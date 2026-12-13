import { cn } from "@/lib/utils";

type PricingSnippetProps = {
    fixed: boolean;
    className?: string;
};

export function PricingSnippet({ fixed, className }: PricingSnippetProps) {
    return (
        <div
            className={cn(
                "@container flex size-full items-center bg-[#fafaf9]",
                className,
            )}
        >
            <div className="ml-[8cqw] flex w-[70cqw] flex-col rounded-[3.5cqw] bg-white p-[6cqw] shadow-[0_0_0_0.3cqw_rgb(0_0_0/7%),0_1cqw_3cqw_rgb(0_0_0/6%)]">
                <span className="text-[4.6cqw] leading-none font-medium text-neutral-500">
                    Pro
                </span>
                <span className="mt-[2.5cqw] text-[11cqw] leading-none font-semibold tracking-tight text-neutral-900">
                    $24
                    <span className="text-[4.6cqw] font-normal tracking-normal text-neutral-400">
                        {" "}
                        / month
                    </span>
                </span>
                <span className="mt-[4cqw] h-[2.2cqw] w-[78%] rounded-full bg-neutral-200" />
                <span className="mt-[2cqw] h-[2.2cqw] w-[56%] rounded-full bg-neutral-200" />
                <span
                    className={cn(
                        "mt-[5.5cqw] flex h-[10cqw] flex-none items-center justify-center rounded-full bg-violet-600 text-[4.6cqw] leading-none font-medium text-white transition-[width] duration-500 ease-out",
                        fixed ? "w-full" : "w-[calc(100%+14cqw)]",
                    )}
                >
                    Start
                </span>
            </div>
        </div>
    );
}
