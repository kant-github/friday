import type { ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const button_variants = cva(
    "inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none transition-[background-color,color,box-shadow,border-color,backdrop-filter,opacity,transform] duration-150 ease-standard focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40",
    {
        variants: {
            variant: {
                light: "bg-white text-black shadow-card hover:bg-hover-light",
                dark: "bg-black text-white hover:bg-hover-dark",
                glass: "bg-white/15 text-white backdrop-blur-[16px] hover:bg-white/25",
                ghost: "text-current hover:bg-black/5",
            },
            size: {
                md: "h-11 gap-x-2 px-5 type-body",
                sm: "h-9 gap-x-1.5 px-3.5 type-small",
                xs: "h-8 gap-x-1 px-3 type-small",
            },
            icon_only: {
                true: "aspect-square px-0",
                false: "",
            },
        },
        defaultVariants: { variant: "light", size: "md", icon_only: false },
    },
);

export type ButtonVariant = NonNullable<
    VariantProps<typeof button_variants>["variant"]
>;
export type ButtonSize = NonNullable<
    VariantProps<typeof button_variants>["size"]
>;

type ButtonProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    href?: string;
    icon_only?: boolean;
    label?: string;
    disabled?: boolean;
    as_child?: boolean;
    className?: string;
    onClick?: () => void;
    children: ReactNode;
};

export function Button({
    variant,
    size,
    href,
    icon_only,
    label,
    disabled,
    as_child,
    className,
    onClick,
    children,
}: ButtonProps) {
    const class_name = cn(
        button_variants({ variant, size, icon_only }),
        className,
    );
    if (as_child) {
        return <Slot className={class_name}>{children}</Slot>;
    }
    if (href) {
        return (
            <a className={class_name} href={href} aria-label={label}>
                {children}
            </a>
        );
    }
    return (
        <button
            type="button"
            className={class_name}
            aria-label={label}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
