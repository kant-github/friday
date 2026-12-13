import { TbCheck, TbCopy } from "react-icons/tb";
import { cn } from "@/lib/utils";

type CopyIconSwapProps = {
    copied: boolean;
};

const icon_class =
    "[grid-area:1/1] transition-[opacity,transform,filter] duration-200 ease-out";
const icon_hidden_class = "scale-50 opacity-0 blur-[4px]";

export function CopyIconSwap({ copied }: CopyIconSwapProps) {
    return (
        <span className="grid place-items-center">
            <TbCopy
                size={18}
                strokeWidth={1.5}
                aria-hidden
                className={cn(icon_class, copied && icon_hidden_class)}
            />
            <TbCheck
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className={cn(icon_class, !copied && icon_hidden_class)}
            />
        </span>
    );
}
