import { TbArrowUpRight, TbChevronRight } from "react-icons/tb";

type ArrowLinkProps = {
    label: string;
    href: string;
};

export function ArrowLink({ label, href }: ArrowLinkProps) {
    return (
        <a
            href={href}
            className="group flex w-fit gap-2 rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
        >
            <span className="flex size-7 shrink-0 items-center justify-center text-black">
                <TbArrowUpRight size={22} strokeWidth={1.5} aria-hidden />
            </span>
            <span className="relative my-auto inline-block pr-[1.375rem] type-small text-trim text-black">
                {label}
                <TbChevronRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden
                    className="absolute mt-[0.125rem] ml-1.5 inline -translate-x-1 opacity-0 transition duration-150 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                />
            </span>
        </a>
    );
}
