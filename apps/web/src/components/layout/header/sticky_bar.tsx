import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type StickyBarProps = {
    visible: boolean;
};

export function StickyBar({ visible }: StickyBarProps) {
    return (
        <div
            aria-hidden={!visible}
            className={cn(
                "fixed inset-x-0 top-0 z-[9998] flex h-16 items-center bg-white text-black transition-[transform,visibility] duration-300 ease-standard",
                visible
                    ? "visible translate-y-0"
                    : "invisible -translate-y-full",
            )}
        >
            <div className="absolute inset-x-0 bottom-0 h-px bg-[rgb(235_232_228)]" />
            <div className="page-container flex items-center justify-between gap-1">
                <a
                    href="/"
                    aria-label={site.name}
                    className="-mx-3 flex h-9 items-center rounded-full px-3 outline-none focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                    <Logo />
                </a>
                <Button variant="dark" size="sm" href="#install">
                    Install
                </Button>
            </div>
        </div>
    );
}
