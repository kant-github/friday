import { shimmer_frame } from "./shimmer_frame";

export const shimmer_vertex_source = `
attribute vec2 a_position;
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const shimmer_fragment_source = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform sampler2D u_source;

const float source_zoom = ${shimmer_frame.zoom};
const vec2 source_offset = vec2(${shimmer_frame.offset_x}, ${shimmer_frame.offset_y});

const int tap_count = 32;
const float tau = 6.28318530718;
const float ray_cells = 32.0;
const float loop_seconds = 30.0;
const vec2 focus = vec2(${shimmer_frame.focus_x}, ${shimmer_frame.focus_y});
const float zoom_strength = 0.28;
const float blend_width = 0.86;

const float flow_amount = 0.4;
const float flow_speed = 4.1;
const float flow_scale = 20.0;
const float flow_softness = 0.5;
const float flow_variation = 0.5;
const float flow_floor = 0.05;

const float pulse_amount = 0.5;
const float pulse_rate = 5.0;
const float pulse_width = 0.105;
const float pulse_spread = 0.5;
const float pulse_falloff = 0.5;
const float pulse_gain = 4.0;

const float breath_amount = 0.6;
const float breath_speed = 1.75;
const float breath_variation = 0.5;
const float breath_smoothness = 0.76;
const float breath_ray_spread = 4.0;

const float vibrance = 0.33;
const float shadow_saturation = 0.29;
const float highlight_saturation = 0.0;
const float contrast = 0.12;

float hash_cell(float cell, float seed) {
    return fract(sin(cell * 127.1 + seed * 311.7) * 43758.5453);
}

float hash_point(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float ease(float u) {
    return u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
}

float value_noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = vec2(ease(f.x), ease(f.y));
    float bottom = mix(hash_point(i), hash_point(i + vec2(1.0, 0.0)), f.x);
    float top = mix(hash_point(i + vec2(0.0, 1.0)), hash_point(i + vec2(1.0, 1.0)), f.x);
    return mix(bottom, top, f.y);
}

float band_noise(float x, float period, float seed) {
    float cell = floor(x);
    float near = hash_cell(mod(cell, period), seed);
    float far = hash_cell(mod(cell + 1.0, period), seed);
    return mix(near, far, ease(x - cell));
}

float ray_noise(vec2 ray, float seed) {
    return value_noise(ray * (ray_cells / tau) + vec2(seed));
}

float loop_noise(float phase, float cells, vec2 offset) {
    float angle = phase * tau;
    vec2 point = vec2(cos(angle), sin(angle)) * (cells / tau) + offset;
    return value_noise(point) * 2.0 - 1.0;
}

float luma(vec3 color) {
    return dot(color, vec3(0.2125, 0.7154, 0.0721));
}

vec3 sample_source(vec2 frame_uv) {
    vec2 uv = (frame_uv - 0.5) / source_zoom + 0.5 + source_offset;
    return texture2D(u_source, clamp(uv, 0.0, 1.0)).rgb;
}

vec3 smear(vec2 uv) {
    vec2 to_pixel = uv - focus;
    float reach = length(to_pixel);
    vec2 ray = to_pixel / max(reach, 0.000001);
    float longest = max(
        max(length(focus), length(vec2(1.0, 0.0) - focus)),
        max(length(vec2(0.0, 1.0) - focus), length(vec2(1.0, 1.0) - focus))
    );
    float radius = reach / longest;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float phase = u_time / loop_seconds;

    float flow_shift = flow_speed * flow_scale * phase
        + flow_variation * flow_scale * ray_noise(ray, 11.0);
    float flow_edge = mix(0.02, 0.5, flow_softness);

    float pulse_progress = fract(pulse_rate * phase + pulse_spread * ray_noise(ray, 23.0));
    float pulse_strength = (1.0 - pulse_falloff * pulse_progress)
        * smoothstep(0.0, 0.1, pulse_progress)
        * smoothstep(0.0, 0.1, 1.0 - pulse_progress);

    vec2 ray_offset = breath_variation * breath_ray_spread
        * vec2(ray_noise(ray, 37.0), ray_noise(ray, 41.0));
    float slow = loop_noise(phase, breath_speed, ray_offset + vec2(7.0, 3.0));
    float fast = loop_noise(phase, breath_speed * 4.0, ray_offset + vec2(19.0, 5.0));
    float breath = mix(fast, slow, breath_smoothness);
    float strength = clamp(zoom_strength * (1.0 + breath_amount * breath), 0.0, 1.0);

    vec3 sum = vec3(0.0);
    float weight_sum = 0.0;
    for (int i = 0; i < tap_count; i++) {
        float t = (float(i) + jitter) / float(tap_count);
        float scale = 1.0 - strength * t;
        float bell = pow(t * (1.0 - t), 1.0 / blend_width);
        float tap_radius = radius * scale;
        float band = band_noise(tap_radius * flow_scale - flow_shift, flow_scale, 3.0);
        band = smoothstep(0.5 - flow_edge, 0.5 + flow_edge, band);
        float flow = mix(1.0, max(band, flow_floor), flow_amount);
        float gap = abs(fract(tap_radius - pulse_progress + 0.5) - 0.5);
        float front = exp(-(gap * gap) / (pulse_width * pulse_width));
        float pulse = 1.0 + pulse_amount * pulse_gain * pulse_strength * front;
        float weight = bell * flow * pulse;
        sum += sample_source(focus + to_pixel * scale) * weight;
        weight_sum += weight;
    }
    return sum / max(weight_sum, 0.0001);
}

vec3 grade(vec3 color) {
    float chroma = max(color.r, max(color.g, color.b)) - min(color.r, min(color.g, color.b));
    color = mix(vec3(luma(color)), color, 1.0 + vibrance * (1.0 - chroma));
    float light = luma(color);
    float shadow_weight = 1.0 - smoothstep(0.0, 0.5, light);
    float highlight_weight = smoothstep(0.5, 1.0, light);
    float amount = 1.0
        + (shadow_saturation - 1.0) * shadow_weight
        + (highlight_saturation - 1.0) * highlight_weight;
    color = mix(vec3(light), color, amount);
    color = clamp(0.5 + (1.0 + contrast) * (color - 0.5), 0.0, 1.0);
    return color - 0.037 * sin(tau * color) + 0.008 * sin(0.5 * tau * color);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    gl_FragColor = vec4(grade(smear(uv)), 1.0);
}
`;
