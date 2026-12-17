import type { ReactNode } from "react";
import { nav_trigger_attribute } from "./header/nav_trigger";

type ContentSheetProps = {
    children: ReactNode;
};

export function ContentSheet({ children }: ContentSheetProps) {
    const trigger_props = { [nav_trigger_attribute]: "" };
    return (
        <div className="relative z-30 bg-page shadow-[0_-16px_40px_-16px_rgb(0_0_0/25%),0_16px_40px_-16px_rgb(0_0_0/18%)]">
            <div className="absolute inset-x-0 top-0 h-px" {...trigger_props} />
            {children}
        </div>
    );
}
