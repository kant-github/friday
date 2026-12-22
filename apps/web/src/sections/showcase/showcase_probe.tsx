"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

type ShowcaseProbeProps = {
    track_ref: RefObject<HTMLDivElement | null>;
    screens: number;
};

class ProbeReader {
    private frame_id = 0;
    private max_diff = 0;
    private max_sticky = 0;
    private last_sizes = "";
    private readonly events: string[] = [];
    private readonly ruler: HTMLDivElement;

    constructor(
        private readonly track: HTMLElement,
        private readonly output: HTMLElement,
        private readonly screens: number,
    ) {
        this.ruler = document.createElement("div");
        this.ruler.style.cssText =
            "position:fixed;top:0;left:0;width:0;height:100vh;visibility:hidden;pointer-events:none";
        document.body.appendChild(this.ruler);
    }

    start() {
        this.tick();
    }

    dispose() {
        cancelAnimationFrame(this.frame_id);
        this.ruler.remove();
    }

    private tick() {
        this.read();
        this.frame_id = requestAnimationFrame(() => this.tick());
    }

    private read() {
        const sticky = this.track.firstElementChild as HTMLElement;
        const cards = [
            ...this.track.querySelectorAll<HTMLElement>(".showcase-card"),
        ];
        const rect = this.track.getBoundingClientRect();
        const sticky_top = sticky.getBoundingClientRect().top;
        const vh = this.ruler.offsetHeight;
        const scrolled = -rect.top / (rect.height / this.screens);
        const pinned = scrolled > 0.05 && scrolled < this.screens - 1.05;
        if (pinned) {
            this.max_sticky = Math.max(this.max_sticky, Math.abs(sticky_top));
        }
        const sizes = `vh=${vh} inner=${window.innerHeight} client=${document.documentElement.clientHeight} visual=${Math.round(window.visualViewport?.height ?? 0)}`;
        if (sizes !== this.last_sizes) {
            this.push(`size ${sizes}`);
            this.last_sizes = sizes;
        }
        const rows = cards.map((card, index) => {
            const style = getComputedStyle(card);
            const number = (name: string) =>
                Number(style.getPropertyValue(name));
            const local = Math.min(
                number("--card-exit"),
                Math.max(
                    0,
                    (scrolled - number("--card-start")) / number("--card-span"),
                ),
            );
            const want =
                (number("--card-enter") - number("--card-travel") * local) * vh;
            const got = card.getBoundingClientRect().top - sticky_top;
            const diff = got - want;
            if (Math.abs(diff) > Math.abs(this.max_diff)) {
                this.max_diff = diff;
            }
            if (Math.abs(diff) > 3) {
                this.push(
                    `card${index} diff=${diff.toFixed(0)} at s=${scrolled.toFixed(2)}`,
                );
            }
            return `c${index} got=${got.toFixed(0)} want=${want.toFixed(0)} diff=${diff.toFixed(1)}`;
        });
        const path = CSS.supports("animation-timeline: view()") ? "css" : "js";
        const version =
            /OS (\d+[_\d]*)/.exec(navigator.userAgent)?.[1] ?? "unknown";
        this.output.textContent = [
            `path=${path} os=${version}`,
            sizes,
            `s=${scrolled.toFixed(3)} sticky_top=${sticky_top.toFixed(1)} max_sticky=${this.max_sticky.toFixed(1)}`,
            ...rows,
            `max_diff=${this.max_diff.toFixed(1)}`,
            ...this.events,
        ].join("\n");
    }

    private push(line: string) {
        if (this.events[this.events.length - 1] === line) {
            return;
        }
        this.events.push(line);
        if (this.events.length > 8) {
            this.events.shift();
        }
    }
}

export function ShowcaseProbe({ track_ref, screens }: ShowcaseProbeProps) {
    const output_ref = useRef<HTMLPreElement>(null);
    const [enabled, set_enabled] = useState(false);

    useEffect(() => {
        set_enabled(window.location.search.includes("probe"));
    }, []);

    useEffect(() => {
        const track = track_ref.current;
        const output = output_ref.current;
        if (!enabled || !track || !output) {
            return;
        }
        const reader = new ProbeReader(track, output, screens);
        reader.start();
        return () => reader.dispose();
    }, [enabled, track_ref, screens]);

    if (!enabled) {
        return null;
    }
    return (
        <pre
            ref={output_ref}
            className="pointer-events-none fixed top-16 left-2 z-[9999] rounded bg-black/85 p-2 font-mono text-[10px] leading-[1.35] whitespace-pre-wrap text-white"
        />
    );
}
