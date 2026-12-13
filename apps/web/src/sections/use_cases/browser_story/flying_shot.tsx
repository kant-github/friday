import { useLayoutEffect, useRef, type RefObject } from "react";
import { ease_in_out } from "./browser_story";
import { PricingSnippet } from "./pricing_snippet";

type FlyingShotProps = {
    root_ref: RefObject<HTMLElement | null>;
    from_ref: RefObject<HTMLElement | null>;
    to_ref: RefObject<HTMLElement | null>;
    progress: number;
    fixed: boolean;
};

class Flight {
    constructor(
        private readonly root: DOMRect,
        private readonly from: DOMRect,
        private readonly to: DOMRect,
        private readonly t: number,
    ) {}

    private mix(a: number, b: number) {
        return a + (b - a) * this.t;
    }

    apply(node: HTMLElement) {
        node.style.left = `${this.mix(this.from.left, this.to.left) - this.root.left}px`;
        node.style.top = `${this.mix(this.from.top, this.to.top) - this.root.top}px`;
        node.style.width = `${this.mix(this.from.width, this.to.width)}px`;
        node.style.height = `${this.mix(this.from.height, this.to.height)}px`;
    }
}

export function FlyingShot({
    root_ref,
    from_ref,
    to_ref,
    progress,
    fixed,
}: FlyingShotProps) {
    const node_ref = useRef<HTMLDivElement>(null);
    const flying = progress > 0 && progress < 1;

    useLayoutEffect(() => {
        const node = node_ref.current;
        const root = root_ref.current;
        const from = from_ref.current;
        const to = to_ref.current;
        if (!flying || !node || !root || !from || !to) {
            return;
        }
        new Flight(
            root.getBoundingClientRect(),
            from.getBoundingClientRect(),
            to.getBoundingClientRect(),
            ease_in_out(progress),
        ).apply(node);
    });

    if (!flying) {
        return null;
    }
    return (
        <div
            ref={node_ref}
            className="pointer-events-none absolute z-30 overflow-hidden rounded-[4px] shadow-[0_0_0_1px_rgb(124_58_237/60%),0_10px_24px_-6px_rgb(0_0_0/35%)]"
        >
            <PricingSnippet fixed={fixed} />
        </div>
    );
}
