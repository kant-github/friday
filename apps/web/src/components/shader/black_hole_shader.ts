export const black_hole_vertex_source = `
attribute vec2 a_position;

void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const black_hole_fragment_source = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;

const float TAU = 6.28318530718;
const float R_IN = 1.7;
const float R_OUT = 7.2;
const float VIEW_WIDTH = 12.0;
const vec2 CENTER = vec2(0.86, 0.5);
const float CAMERA_DISTANCE = 40.0;
const float START_DISTANCE = 16.0;
const float TILT = 0.16;
const float ROLL = -0.14;
const float SPIN = 0.45;
const float CYCLE = 14.0;
const int STEPS = 150;
const float SHADOW_RADIUS = 2.598;
const vec3 HOLE_CORE = vec3(0.46, 0.45, 0.435);
const vec3 HOLE_RIM = vec3(0.56, 0.55, 0.535);

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float ring_noise(vec2 p, float period) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float x0 = mod(cell.x, period);
    float x1 = mod(cell.x + 1.0, period);
    float a = hash(vec2(x0, cell.y));
    float b = hash(vec2(x1, cell.y));
    float c = hash(vec2(x0, cell.y + 1.0));
    float d = hash(vec2(x1, cell.y + 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float streak_layer(float turn, float r, float seed) {
    float wide = ring_noise(vec2(turn * 14.0, r * 2.1 + seed), 14.0);
    float mid = ring_noise(vec2(turn * 42.0, r * 5.3 + seed * 1.7), 42.0);
    float fine = ring_noise(vec2(turn * 126.0, r * 13.0 + seed * 2.3), 126.0);
    return wide * 0.5 + mid * 0.32 + fine * 0.18;
}

float grain_layer(float turn, float r, float seed) {
    return ring_noise(vec2(turn * 520.0, r * 40.0 + seed), 520.0);
}

vec2 dust(vec2 q, float r) {
    float base_turn = atan(q.y, q.x) / TAU;
    float omega = SPIN * pow(R_IN / r, 1.5);
    vec2 sum = vec2(0.0);
    float norm = 0.0;
    for (int k = 0; k < 2; k++) {
        float clock = u_time / CYCLE + 0.5 * float(k);
        float phase = fract(clock);
        float seed = floor(clock) * 7.31 + float(k) * 3.17;
        float weight = 1.0 - abs(2.0 * phase - 1.0);
        float turn = base_turn - omega * (phase - 0.5) * CYCLE / TAU;
        vec2 layer = vec2(
            streak_layer(turn, r, seed),
            grain_layer(turn, r, seed)
        );
        sum += weight * (layer - 0.5);
        norm += weight * weight;
    }
    return 0.5 + sum / sqrt(norm);
}

void main() {
    vec2 uv = (gl_FragCoord.xy - u_resolution * CENTER) / u_resolution.x * VIEW_WIDTH;
    float roll_cos = cos(ROLL);
    float roll_sin = sin(ROLL);
    uv = vec2(roll_cos * uv.x - roll_sin * uv.y, roll_sin * uv.x + roll_cos * uv.y);

    float tilt_cos = cos(TILT);
    float tilt_sin = sin(TILT);
    vec3 eye = CAMERA_DISTANCE * vec3(0.0, tilt_sin, -tilt_cos);
    vec3 forward = vec3(0.0, -tilt_sin, tilt_cos);
    vec3 up = vec3(0.0, tilt_cos, tilt_sin);

    vec3 v = normalize(forward * CAMERA_DISTANCE + vec3(uv.x, 0.0, 0.0) + up * uv.y);
    vec3 p = eye + v * (CAMERA_DISTANCE - START_DISTANCE);
    vec3 h = cross(p, v);
    float h2 = dot(h, h);

    vec3 ink = vec3(0.0);
    vec3 glow = vec3(0.0);
    float cover = 0.0;

    for (int i = 0; i < STEPS; i++) {
        float r2 = dot(p, p);
        if (r2 < 1.0) {
            break;
        }
        if (r2 > 300.0 && dot(p, v) > 0.0) {
            break;
        }
        float dist = sqrt(r2);
        float dt = clamp(0.055 * dist, 0.03, 2.5);
        vec3 before = p;
        v += -1.5 * h2 * p / (r2 * r2 * dist) * dt;
        p += v * dt;

        if (before.y * p.y < 0.0) {
            vec3 hit = mix(before, p, before.y / (before.y - p.y));
            float r = length(hit.xz);
            if (r > R_IN && r < R_OUT) {
                vec2 d = dust(hit.xz, r);
                float span = (r - R_IN) / (R_OUT - R_IN);
                float inner = smoothstep(0.0, 0.14, span);
                float outer = 1.0 - smoothstep(0.42, 1.0, span + (d.x - 0.5) * 0.45);
                vec3 flow = normalize(vec3(-hit.z, 0.0, hit.x));
                float boost = 1.0 + 0.55 * dot(flow, -normalize(v));
                float heat = pow(R_IN / r, 0.9);
                float streak = smoothstep(0.25, 0.8, d.x);
                float speck = smoothstep(0.55, 0.85, d.y);
                float density = inner * outer
                    * (0.12 + 1.0 * streak + 0.4 * speck)
                    * mix(0.55, 1.0, heat) * boost;
                float amount = clamp(density, 0.0, 1.0) * 0.9;
                float warm = clamp(heat * boost * (0.55 + 0.6 * streak), 0.0, 1.0);
                vec3 ink_tone = mix(vec3(0.8, 0.79, 0.77), vec3(0.47, 0.46, 0.445), warm);
                vec3 glow_tone = mix(vec3(0.74, 0.73, 0.715), vec3(0.96, 0.955, 0.945), warm);
                ink += (1.0 - cover) * amount * ink_tone;
                glow += (1.0 - cover) * amount * glow_tone;
                cover += (1.0 - cover) * amount;
            }
        }
    }

    float impact = sqrt(h2);
    float pixel = VIEW_WIDTH / u_resolution.x;
    float hole = 1.0 - smoothstep(SHADOW_RADIUS - pixel, SHADOW_RADIUS + pixel, impact);
    float depth = impact / SHADOW_RADIUS;
    vec3 hole_tone = mix(HOLE_CORE, HOLE_RIM, depth * depth * depth);
    vec4 outside = vec4(ink, cover);
    vec4 inside = vec4(glow + (1.0 - cover) * hole_tone, 1.0);
    vec4 shade = mix(outside, inside, hole);
    vec3 color = shade.rgb;
    float alpha = shade.a;

    vec2 edge = gl_FragCoord.xy / u_resolution;
    float fade = smoothstep(0.0, 0.06, edge.x)
        * smoothstep(0.0, 0.08, edge.y)
        * smoothstep(0.0, 0.08, 1.0 - edge.y);
    gl_FragColor = vec4(color, alpha) * fade;
}
`;
