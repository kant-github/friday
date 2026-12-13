import { MediaArt } from "@/components/ui/media_art";
import { cn } from "@/lib/utils";
import type { ArtPalette } from "@/components/ui/media_art";

export type Resource = {
    id: string;
    title: string;
    footer: string;
    href: string;
    palette: ArtPalette;
    seed: number;
};

type ResourceCardProps = {
    item: Resource;
    featured?: boolean;
};

const hole_class =
    "absolute left-[4.2cqw] size-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1c1917]";

export function ResourceCard({ item, featured = false }: ResourceCardProps) {
    return (
        <>
            <div
                className={cn(
                    "pointer-events-none relative aspect-[1214/1710] shadow-[0_1px_1px_rgb(0_0_0/4%),0_2px_4px_rgb(0_0_0/4%)]",
                    featured
                        ? "h-[17rem] rounded-[0.625rem] sm:h-[21rem]"
                        : "h-60 rounded-l-[0.625rem] sm:h-[18.5rem]",
                )}
            >
                <MediaArt
                    palette={item.palette}
                    seed={item.seed}
                    noise={0.2}
                    className="size-full rounded-[inherit]"
                >
                    <div className="absolute inset-0 [container-type:size]">
                        <span className="absolute inset-y-0 left-[8.4cqw] w-px bg-white/22 shadow-[1px_0_0_rgb(0_0_0/5%)]" />
                        <span className={cn(hole_class, "top-[26%]")} />
                        <span className={cn(hole_class, "top-[74%]")} />
                        <span className="absolute top-[4.6cqh] right-[6cqw] left-[16.8cqw] font-display text-[5.8cqh] leading-[1.08] font-normal tracking-[-0.01em] text-white/88">
                            {item.title}
                        </span>
                        <span className="absolute bottom-[5.4cqh] left-[16.8cqw] max-w-[52cqw] font-sans text-[2.3cqh] leading-[1.25] text-white/92">
                            {item.footer}
                        </span>
                    </div>
                </MediaArt>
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
