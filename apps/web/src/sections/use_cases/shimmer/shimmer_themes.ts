export type Rgb = readonly [number, number, number];

export type ShimmerTheme = {
    palette: { deep: Rgb; mid: Rgb; haze: Rgb; light: Rgb };
    shape: string;
    motion: string;
    glint_direction: readonly [number, number];
};

export type ShimmerThemeName =
    "bubbles" | "aurora" | "swirl" | "ripples" | "prism" | "moss";

const bubbles: ShimmerTheme = {
    palette: {
        deep: [0.373, 0.46, 0.578],
        mid: [0.618, 0.703, 0.734],
        haze: [0.811, 0.853, 0.872],
        light: [0.925, 0.943, 0.952],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.4 + vec2(3.7, 1.2)),
        fbm(p * 1.4 + vec2(0.4, 6.6))
    );
    float clouds = fbm(p * 1.8 + warp * 1.6);
    vec2 first = (uv - vec2(0.30, 0.62)) * mat2(0.86, -0.5, 0.5, 0.86);
    vec2 second = (uv - vec2(0.76, 0.30)) * mat2(0.6, 0.8, -0.8, 0.6);
    float lenses = exp(-dot(first * vec2(1.0, 2.4), first * vec2(1.0, 2.4)) * 7.0)
        + 0.8 * exp(-dot(second * vec2(1.0, 2.2), second * vec2(1.0, 2.2)) * 9.0);
    return clouds * 0.7 + lenses * 0.3;
`,
    motion: `
    vec2 centers[2];
    centers[0] = orbit(vec2(0.30 * aspect, 0.62), 0.06, 1.0, phase, 0.0);
    centers[1] = orbit(vec2(0.76 * aspect, 0.30), 0.07, -1.0, phase, 0.5);
    vec2 push = vec2(0.0);
    float glow = 0.0;
    for (int i = 0; i < 2; i++) {
        vec2 to_point = p - centers[i];
        float reach = length(to_point);
        vec2 direction = to_point / max(reach, 0.00001);
        float breath = sin(tau * (phase * 2.0 + float(i) * 0.5));
        float falloff = exp(-reach * 2.5);
        push += direction * breath * falloff;
        glow += sin(tau * (reach * 3.0 - phase * 3.0 - float(i) * 0.5)) * falloff;
    }
    return vec3(push, glow);
`,
    glint_direction: [1.0, 0.8],
};

const aurora: ShimmerTheme = {
    palette: {
        deep: [0.177, 0.208, 0.328],
        mid: [0.281, 0.36, 0.489],
        haze: [0.551, 0.643, 0.701],
        light: [0.847, 0.881, 0.898],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.2 + vec2(5.2, 1.9)),
        fbm(p * 1.2 + vec2(2.8, 7.4))
    );
    float clouds = fbm(p * 1.6 + warp * 1.8);
    float y = uv.y + 0.14 * sin(p.x * 2.2 + warp.y * 3.0);
    float bands = 0.5 + 0.5 * sin(y * 4.5 + warp.x * 2.0);
    return clouds * 0.66 + bands * 0.3 + (uv.y - 0.5) * 0.12;
`,
    motion: `
    float sway = sin(tau * (p.x * 0.9 - phase * 2.0) + uv.y * 2.5);
    float drift = sin(tau * (uv.y * 1.2 + phase));
    float curtain = sin(tau * (uv.y * 2.5 + 0.2 * sin(tau * (p.x * 0.7 - phase)) - phase * 2.0));
    return vec3(drift * 0.3, sway * 0.85, curtain * 0.8);
`,
    glint_direction: [0.3, 1.0],
};

const swirl: ShimmerTheme = {
    palette: {
        deep: [0.259, 0.328, 0.455],
        mid: [0.426, 0.517, 0.627],
        haze: [0.61, 0.697, 0.727],
        light: [0.895, 0.92, 0.932],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.3 + vec2(4.1, 2.6)),
        fbm(p * 1.3 + vec2(8.3, 0.7))
    );
    float clouds = fbm(p * 1.7 + warp * 1.6);
    vec2 to_point = p - vec2(0.62 * aspect, 0.45);
    float reach = length(to_point);
    float angle = atan(to_point.y, to_point.x);
    float spiral = 0.5 + 0.5 * sin(angle * 2.0 + reach * 5.0 + warp.x * 3.0);
    float ring = smoothstep(0.08, 0.4, reach) * smoothstep(1.1, 0.4, reach);
    return clouds * 0.72 + spiral * 0.2 * ring;
`,
    motion: `
    vec2 to_point = p - vec2(0.62 * aspect, 0.45);
    float reach = length(to_point);
    float angle = atan(to_point.y, to_point.x);
    vec2 around = vec2(-to_point.y, to_point.x) / max(reach, 0.00001);
    float falloff = exp(-reach * 2.0) * smoothstep(0.08, 0.4, reach);
    float spin = sin(tau * (reach * 2.0 - phase * 2.0));
    float arms = sin(angle * 2.0 + tau * (reach * 2.5 - phase * 3.0));
    return vec3(around * spin * falloff * 0.8, arms * falloff * 0.8);
`,
    glint_direction: [1.0, -0.4],
};

const ripples: ShimmerTheme = {
    palette: {
        deep: [0.207, 0.253, 0.375],
        mid: [0.301, 0.384, 0.512],
        haze: [0.632, 0.714, 0.744],
        light: [0.924, 0.942, 0.951],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.4 + vec2(2.3, 5.1)),
        fbm(p * 1.4 + vec2(7.9, 1.3))
    );
    float clouds = fbm(p * 1.8 + warp * 1.6);
    float orbs = orb(uv, vec2(0.26, 0.74), 9.0)
        + 0.85 * orb(uv, vec2(0.82, 0.28), 12.0)
        + 0.6 * orb(uv, vec2(0.60, 0.02), 14.0);
    return clouds * 0.7 + orbs * 0.5;
`,
    motion: `
    vec2 centers[3];
    centers[0] = orbit(vec2(0.28 * aspect, 0.72), 0.08, 1.0, phase, 0.0);
    centers[1] = orbit(vec2(0.80 * aspect, 0.30), 0.10, -1.0, phase, 0.35);
    centers[2] = orbit(vec2(0.55 * aspect, 0.96), 0.06, 2.0, phase, 0.7);
    vec2 push = vec2(0.0);
    float wave_sum = 0.0;
    for (int i = 0; i < 3; i++) {
        vec2 to_point = p - centers[i];
        float reach = length(to_point);
        vec2 direction = to_point / max(reach, 0.00001);
        float gain = 1.0 - float(i) * 0.2;
        float wave = gain * sin(tau * (reach * 9.0 - phase * 6.0 - float(i) * 0.33))
            * exp(-reach * 1.6);
        push += direction * wave;
        wave_sum += wave;
    }
    return vec3(push, wave_sum);
`,
    glint_direction: [1.0, 0.6],
};

const prism: ShimmerTheme = {
    palette: {
        deep: [0.86, 0.86, 0.86],
        mid: [0.6, 0.6, 0.6],
        haze: [0.74, 0.74, 0.74],
        light: [0.89, 0.89, 0.89],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.1 + vec2(6.1, 2.4)),
        fbm(p * 1.1 + vec2(1.8, 8.3))
    );
    float clouds = fbm(p * 1.4 + warp * 1.5);
    float sweep = uv.x * 0.52 + (uv.y - 0.5) * 0.08;
    float glow = orb(uv, vec2(0.62, 0.92), 6.0);
    return 0.08 + sweep + (clouds - 0.5) * 0.4 + glow * 0.16;
`,
    motion: `
    float drift = sin(tau * (uv.y * 1.1 + phase));
    float sway = sin(tau * (p.x * 0.7 - phase * 2.0) + uv.y * 2.0);
    float swell = sin(tau * (p.x * 0.5 + uv.y * 0.8 - phase * 2.0));
    return vec3(sway * 0.55, drift * 0.35, swell * 0.6);
`,
    glint_direction: [1.0, 0.35],
};

const moss: ShimmerTheme = {
    palette: {
        deep: [0.207, 0.253, 0.375],
        mid: [0.301, 0.384, 0.512],
        haze: [0.588, 0.679, 0.715],
        light: [0.786, 0.833, 0.855],
    },
    shape: `
    vec2 warp = vec2(
        fbm(p * 1.1 + vec2(3.4, 6.2)),
        fbm(p * 1.1 + vec2(9.1, 1.6))
    );
    float clouds = fbm(p * 1.4 + warp * 1.5);
    float line = uv.y - (0.26 + 0.58 * uv.x) + (warp.x - 0.5) * 0.16;
    float streak = smoothstep(0.07, -0.03, line) * smoothstep(-0.62, -0.04, line);
    streak *= 1.0 - 0.55 * uv.x;
    float glow = orb(uv, vec2(0.92, 0.12), 5.0);
    return 0.74 + (clouds - 0.5) * 0.3 + glow * 0.1 - streak * 0.66;
`,
    motion: `
    float along = uv.y - 0.58 * uv.x;
    float drift = sin(tau * (along * 1.3 + phase));
    float sway = sin(tau * (p.x * 0.6 - phase * 2.0) + uv.y * 2.0);
    float swell = sin(tau * (along * 1.6 - phase * 2.0));
    return vec3(sway * 0.5, drift * 0.45, swell * 0.6);
`,
    glint_direction: [1.0, 0.58],
};

export const shimmer_themes: Record<ShimmerThemeName, ShimmerTheme> = {
    bubbles,
    aurora,
    swirl,
    ripples,
    prism,
    moss,
};
