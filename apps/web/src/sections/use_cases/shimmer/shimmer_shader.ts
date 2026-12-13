import type { Rgb, ShimmerTheme } from "./shimmer_themes";

export const shimmer_vertex_source = `
attribute vec2 a_position;
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const source_helpers = `
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    mat2 turn = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 6; i++) {
        value += amplitude * noise(p);
        p = turn * p * 2.03 + vec2(1.7, 9.2);
        amplitude *= 0.5;
    }
    return value;
}

float orb(vec2 uv, vec2 center, float size) {
    vec2 d = uv - center;
    return exp(-dot(d, d) * size);
}
`;

const motion_helpers = `
const float tau = 6.28318530718;

float hash_point(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float value_noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float bottom = mix(hash_point(i), hash_point(i + vec2(1.0, 0.0)), f.x);
    float top = mix(hash_point(i + vec2(0.0, 1.0)), hash_point(i + vec2(1.0, 1.0)), f.x);
    return mix(bottom, top, f.y);
}

float luma(vec3 color) {
    return dot(color, vec3(0.2125, 0.7154, 0.0721));
}

vec2 orbit(vec2 base, float radius, float turns, float phase, float offset) {
    float angle = tau * (turns * phase + offset);
    return base + radius * vec2(cos(angle), sin(angle));
}
`;

export class ShimmerShader {
    constructor(private readonly theme: ShimmerTheme) {}

    source() {
        const { deep, mid, haze, light } = this.theme.palette;
        return `
precision highp float;

uniform vec2 u_resolution;

const vec3 deep = ${this.vec3(deep)};
const vec3 mid = ${this.vec3(mid)};
const vec3 haze = ${this.vec3(haze)};
const vec3 light = ${this.vec3(light)};

${source_helpers}

float shape_cover(vec2 uv, vec2 p, float aspect) {
${this.theme.shape}
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 p = uv * vec2(aspect, 1.0);
    float cover = shape_cover(uv, p, aspect);
    cover = (cover - 0.45) * 1.8 + 0.45;
    vec3 color = mix(deep, mid, smoothstep(0.0, 0.45, cover));
    color = mix(color, haze, smoothstep(0.40, 0.62, cover));
    color = mix(color, light, smoothstep(0.58, 0.84, cover));
    gl_FragColor = vec4(color, 1.0);
}
`;
    }

    motion() {
        const [glint_x, glint_y] = this.theme.glint_direction;
        return `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform sampler2D u_source;

const int tap_count = 16;
const float loop_seconds = 24.0;
const float push_amount = 0.018;
const float blur_amount = 0.035;
const float crest_amount = 0.14;
const float glint_passes = 2.0;
const float glint_width = 0.075;
const float glint_amount = 0.30;
const float sparkle_scale = 46.0;
const vec2 glint_direction = vec2(${this.number(glint_x)}, ${this.number(glint_y)});
const vec3 tint = ${this.vec3(this.theme.palette.light)};

const float vibrance = 0.25;
const float shadow_saturation = 0.75;
const float highlight_saturation = 0.45;
const float contrast = 0.08;

${motion_helpers}

vec3 motion_field(vec2 uv, vec2 p, float aspect, float phase) {
${this.theme.motion}
}

vec3 grade(vec3 color) {
    float chroma = max(color.r, max(color.g, color.b)) - min(color.r, min(color.g, color.b));
    color = mix(vec3(luma(color)), color, 1.0 + vibrance * (1.0 - chroma));
    float shade = luma(color);
    float shadow_weight = 1.0 - smoothstep(0.0, 0.5, shade);
    float highlight_weight = smoothstep(0.5, 1.0, shade);
    float amount = 1.0
        + (shadow_saturation - 1.0) * shadow_weight
        + (highlight_saturation - 1.0) * highlight_weight;
    color = mix(vec3(shade), color, amount);
    return clamp(0.5 + (1.0 + contrast) * (color - 0.5), 0.0, 1.0);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 p = uv * vec2(aspect, 1.0);
    float phase = fract(u_time / loop_seconds);

    vec3 field = motion_field(uv, p, aspect, phase);
    vec2 push = field.xy;
    push.x /= aspect;

    vec2 offset = push * push_amount;
    vec2 blur = push * blur_amount;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    vec3 sum = vec3(0.0);
    float weight_sum = 0.0;
    for (int i = 0; i < tap_count; i++) {
        float t = (float(i) + jitter) / float(tap_count) - 0.5;
        float weight = 1.0 - abs(t) * 1.6;
        sum += texture2D(u_source, clamp(uv + offset + blur * t, 0.0, 1.0)).rgb * weight;
        weight_sum += weight;
    }
    vec3 color = sum / max(weight_sum, 0.0001);

    float crest = smoothstep(0.3, 1.1, field.z);
    color += crest_amount * crest * (1.0 - luma(color)) * mix(vec3(1.0), tint, 0.5);

    float along = dot(uv, normalize(glint_direction));
    float glint_center = fract(phase * glint_passes) * 2.2 - 0.6;
    float gap = along - glint_center;
    float glint = exp(-(gap * gap) / (glint_width * glint_width));
    float sparkle = value_noise(p * sparkle_scale + vec2(phase * 40.0, 0.0));
    glint *= 0.55 + 0.45 * sparkle;
    color += glint_amount * glint * mix(vec3(1.0), tint, 0.6) * (0.6 + 0.4 * crest);

    gl_FragColor = vec4(grade(color), 1.0);
}
`;
    }

    fallback() {
        const { deep, mid, haze, light } = this.theme.palette;
        return `linear-gradient(160deg, ${this.css(deep)} 0%, ${this.css(mid)} 40%, ${this.css(haze)} 70%, ${this.css(light)} 100%)`;
    }

    private vec3(color: Rgb) {
        return `vec3(${color.map((value) => this.number(value)).join(", ")})`;
    }

    private number(value: number) {
        return value.toFixed(3);
    }

    private css(color: Rgb) {
        const [r, g, b] = color.map((value) => Math.round(value * 255));
        return `rgb(${r} ${g} ${b})`;
    }
}
