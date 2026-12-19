import { RevealItem } from "@/components/motion/reveal_group";

export type NavItem = {
    label: string;
    href?: string;
};

type NavMenuProps = {
    items: readonly NavItem[];
};

const trigger_class = "group flex items-center outline-none";
const pill_class =
    "block rounded-[1.125rem] px-3 py-2 text-center type-small transition-[background-color,backdrop-filter] duration-150 ease-standard group-hover:bg-white/15 group-hover:backdrop-blur-[16px] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-blue-600";

export function NavMenu({ items }: NavMenuProps) {
    return (
        <ul role="list" className="flex">
            {items.map((item) => (
                <RevealItem
                    as="li"
                    key={item.label}
                    distance={-6}
                    blur={false}
                    className="flex"
                >
                    {item.href ? (
                        <a href={item.href} className={trigger_class}>
                            <span className={pill_class}>{item.label}</span>
                        </a>
                    ) : (
                        <button type="button" className={trigger_class}>
                            <span className={pill_class}>{item.label}</span>
                        </button>
                    )}
                </RevealItem>
            ))}
        </ul>
    );
}
