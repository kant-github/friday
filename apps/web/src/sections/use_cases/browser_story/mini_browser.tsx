import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";
import { PricingSnippet } from "./pricing_snippet";

type MiniBrowserProps = {
    on: boolean;
    url: string;
    loading: number | null;
    page_shown: boolean;
    reloading: boolean;
    fixed: boolean;
    target_ref: Ref<HTMLDivElement>;
    overlay: ReactNode;
};

export function MiniBrowser({
    on,
    url,
    loading,
    page_shown,
    reloading,
    fixed,
    target_ref,
    overlay,
}: MiniBrowserProps) {
    return (
        <div
            className={cn(
                "relative flex min-h-0 flex-col overflow-hidden rounded-[0.625rem] bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/10%),0_12px_28px_-10px_rgb(0_0_0/28%)] transition-opacity duration-500",
                on ? "opacity-100" : "opacity-60",
            )}
        >
            <div className="relative flex h-6 flex-none items-center gap-2 border-b border-black/[0.06] px-2.5">
                <div className="flex gap-1" aria-hidden="true">
                    <span className="size-1.5 rounded-full bg-black/[0.12]" />
                    <span className="size-1.5 rounded-full bg-black/[0.12]" />
                    <span className="size-1.5 rounded-full bg-black/[0.12]" />
                </div>
                <div className="flex h-4 min-w-0 flex-1 items-center rounded-full bg-neutral-100 px-2 font-mono text-[9px] leading-none text-neutral-500">
                    <span className="truncate">{url}</span>
                </div>
                {loading !== null && (
                    <span
                        className="absolute bottom-0 left-0 h-[2px] bg-violet-500"
                        style={{ width: `${Math.round(loading * 100)}%` }}
                    />
                )}
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden bg-[#fafaf9]">
                <div
                    className={cn(
                        "absolute inset-0 flex flex-col",
                        page_shown
                            ? "opacity-100 transition-opacity duration-300"
                            : "opacity-0",
                        reloading && "opacity-40",
                    )}
                >
                    <div className="flex h-[16%] flex-none items-center gap-[3%] px-[6%]">
                        <span className="size-2 rounded-full bg-neutral-800" />
                        <span className="h-1 w-[14%] rounded-full bg-neutral-200" />
                        <span className="ml-auto h-1 w-[10%] rounded-full bg-neutral-200" />
                        <span className="h-1 w-[10%] rounded-full bg-neutral-200" />
                    </div>
                    <div className="flex min-h-0 flex-1 items-center justify-center pb-[4%]">
                        <div
                            ref={target_ref}
                            className="relative aspect-[3/2] h-[88%] max-w-[92%]"
                        >
                            <PricingSnippet fixed={fixed} />
                            {overlay}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
