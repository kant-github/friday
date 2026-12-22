import { ShimmerBackdrop } from "@/components/shader/shimmer_backdrop";
import type { ShimmerPalette } from "@/components/shader/shimmer_source_shader";
import { cn } from "@/lib/utils";

export type Resource = {
    id: string;
    title: string;
    footer: string;
    href: string;
    palette: ShimmerPalette;
    dark_text?: boolean;
};

type ResourceCardProps = {
    item: Resource;
    featured?: boolean;
};

const hole_class =
    "absolute left-[4.2cqw] size-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1c1917]";

export function ResourceCard({ item, featured = false }: ResourceCardProps) {
    const text_class = item.dark_text ? "text-[#1c1b30]" : "text-white/90";
    return (
        <>
            <div
                className={cn(
                    "pointer-events-none relative aspect-[1214/1710] shadow-[3px_4px_8px_-3px_rgb(0_0_0/0.1),8px_14px_24px_-12px_rgb(0_0_0/0.13)]",
                    featured
                        ? "h-[17rem] rounded-[0.625rem] sm:h-[21rem]"
                        : "h-60 rounded-l-[0.625rem] sm:h-[18.5rem]",
                )}
            >
                <div className="relative isolate size-full overflow-hidden rounded-[inherit] [transform:translateZ(0)]">
                    <ShimmerBackdrop
                        palette={item.palette}
                        dim={0.04}
                        grain={0.4}
                        grain_contrast={1.8}
                    />
                    <div className="absolute inset-0 [container-type:size]">
                        <span className="absolute inset-y-0 left-[8.4cqw] w-px bg-white/22 shadow-[1px_0_0_rgb(0_0_0/5%)]" />
                        <span className={cn(hole_class, "top-[26%]")} />
                        <span className={cn(hole_class, "top-[74%]")} />
                        <span
                            className={cn(
                                "absolute top-[4.6cqh] right-[6cqw] left-[16.8cqw] font-display text-[5.8cqh] leading-[1.08] font-normal tracking-[-0.01em]",
                                text_class,
                            )}
                        >
                            {item.title}
                        </span>
                        <span
                            className={cn(
                                "absolute bottom-[5.4cqh] left-[16.8cqw] max-w-[52cqw] font-sans text-[2.3cqh] leading-[1.25]",
                                text_class,
                            )}
                        >
                            {item.footer}
                        </span>
                    </div>
                </div>
                <div className="absolute inset-0 z-[3] rounded-[inherit] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/7.5%)]" />
            </div>
            <a
                className="absolute inset-0 rounded-[0.625rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                href={item.href}
                aria-label={item.title}
            />
        </>
    );
}
