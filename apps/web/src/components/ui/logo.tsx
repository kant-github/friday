import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LogoProps = {
    className?: string;
};

export function Logo({ className }: LogoProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 font-display type-large leading-none font-bold tracking-[-0.02em] text-current",
                className,
            )}
        >
            <svg
                className="flex-none"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
            >
                <path
                    d="M1 10.5c2.2 0 2.2-5 4.4-5s2.2 5 4.4 5 2.2-5 4.4-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                />
            </svg>
            {site.name}
        </span>
    );
}
