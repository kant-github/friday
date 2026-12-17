"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(on_change: () => void) {
    const media = window.matchMedia(query);
    media.addEventListener("change", on_change);
    return () => media.removeEventListener("change", on_change);
}

function client_value() {
    return window.matchMedia(query).matches;
}

function server_value() {
    return false;
}

export function usePrefersReducedMotion() {
    return useSyncExternalStore(subscribe, client_value, server_value);
}
