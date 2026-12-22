import { shimmer_frame } from "./shimmer_frame";

export type ShimmerPalette = 
    | "green"
    | "blue"
    | "neutral"
    | "dusk"
    | "pearl"
    | "mist"
    | "slate"
    | "indigo"
    | "midnight";

type PaletteColors = {
    deep: string;
    sky: string;
    haze: string;
    cloud: string;
    abyss?: string;
    corner_shade?: string;
};

const palettes: Record<ShimmerPalette, PaletteColors> = {
    green: {
        deep: "0.080, 0.310, 0.185",
        sky: "0.170, 0.445, 0.290",
        haze: "0.650, 0.715, 0.680",
        cloud: "0.930, 0.942, 0.935",
    },
    blue: {
        deep: "0.055, 0.165, 0.380",
        sky: "0.150, 0.360, 0.680",
        haze: "0.640, 0.725, 0.840",
        cloud: "0.930, 0.948, 0.972",
    },
    dusk: {
        deep: "0.158, 0.158, 0.280",
        sky: "0.352, 0.417, 0.506",
        haze: "0.499, 0.579, 0.639",
        cloud: "0.561, 0.665, 0.691",
        abyss: "0.120, 0.060, 0.085",
        corner_shade: "1.25",
    },
    pearl: {
        deep: "0.505, 0.563, 0.628",
        sky: "0.585, 0.656, 0.682",
        haze: "0.720, 0.790, 0.820",
        cloud: "0.860, 0.900, 0.915",
    },
    mist: {
        deep: "0.308, 0.362, 0.459",
        sky: "0.418, 0.479, 0.549",
        haze: "0.505, 0.563, 0.628",
        cloud: "0.585, 0.656, 0.682",
    },
    slate: {
        deep: "0.213, 0.237, 0.368",
        sky: "0.308, 0.362, 0.459",
        haze: "0.418, 0.479, 0.549",
        cloud: "0.505, 0.563, 0.628",
    },
    indigo: {
        deep: "0.177, 0.170, 0.298",
        sky: "0.213, 0.237, 0.368",
        haze: "0.308, 0.362, 0.459",
        cloud: "0.418, 0.479, 0.549",
    },
    midnight: {
        deep: "0.145, 0.110, 0.211",
        sky: "0.177, 0.170, 0.298",
        haze: "0.213, 0.237, 0.368",
        cloud: "0.308, 0.362, 0.459",
    },
    neutral: {
        deep: "0.340, 0.340, 0.345",
        sky: "0.530, 0.530, 0.535",
        haze: "0.760, 0.760, 0.765",
        cloud: "0.935, 0.935, 0.938",
    },
};

export function shimmer_source_fragment_source(palette: ShimmerPalette) {
    const colors = palettes[palette];
    return `
precision highp float;

uniform vec2 u_resolution;

const float source_zoom = ${shimmer_frame.zoom};
const vec2 source_offset = vec2(${shimmer_frame.offset_x}, ${shimmer_frame.offset_y});

const vec2 focus = vec2(${shimmer_frame.focus_x}, ${shimmer_frame.focus_y});

const vec3 deep = vec3(${colors.deep});
const vec3 sky_tone = vec3(${colors.sky});
const vec3 haze = vec3(${colors.haze});
const vec3 cloud_white = vec3(${colors.cloud});
const vec3 abyss = vec3(${colors.abyss ?? colors.deep});
const float corner_shade = ${colors.corner_shade ?? "0.0"};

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

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 frame = (uv - 0.5 - source_offset) * source_zoom + 0.5;
    vec2 p = frame * vec2(u_resolution.x / u_resolution.y, 1.0);
    vec2 warp = vec2(
        fbm(p * 1.1 + vec2(3.1, 7.7)),
        fbm(p * 1.1 + vec2(8.4, 2.2))
    );
    vec2 from_focus = frame - focus;
    vec2 polar = vec2(atan(from_focus.y, from_focus.x), length(from_focus));
    float billows = fbm(p * 1.5 + warp * 1.8 + vec2(4.0, 1.0));
    float wisps = fbm(polar * vec2(7.0, 2.2) + warp * 1.2);
    float threads = fbm(polar * vec2(34.0, 3.0) + warp * 0.6 + vec2(2.0, 5.0));
    float cover = billows * 0.68 + wisps * 0.24 + threads * 0.08;
    cover = (cover - 0.5) * 2.0 + 0.5;
    cover += (frame.x - 0.50) * 0.62;
    cover += (0.35 - frame.y) * 0.10;
    cover -= smoothstep(0.60, 1.0, frame.x) * smoothstep(0.35, 0.95, frame.y) * 1.0;
    cover += smoothstep(0.30, 0.0, frame.x) * smoothstep(0.55, 1.0, frame.y) * 0.30;
    cover -= smoothstep(0.38, 1.0, frame.x) * (1.0 - smoothstep(0.0, 0.62, frame.y)) * corner_shade;
    vec3 floor_tone = mix(abyss, deep, smoothstep(-0.55, -0.05, cover));
    vec3 sky = mix(floor_tone, sky_tone, smoothstep(0.0, 0.42, cover));
    vec3 color = mix(sky, haze, smoothstep(0.36, 0.56, cover));
    color = mix(color, cloud_white, smoothstep(0.50, 0.74, cover));
    gl_FragColor = vec4(color, 1.0);
}
`;
}
