import { TbMenu } from "react-icons/tb";
import { NavMenu, type NavItem } from "./nav_menu";
import { RevealGroup, RevealItem } from "@/components/motion/reveal_group";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { entry_stagger, entry_timeline } from "@/lib/entry_timeline";
import { site } from "@/lib/site";

const menu_items: NavItem[] = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Timeline", href: "#timeline" },
    { label: "FAQ", href: "#faq" },
];

export function TopNav() {
    return (
        <RevealGroup
            trigger="mount"
            delay={entry_timeline.nav}
            stagger={entry_stagger.nav}
            className="page-container relative z-50 flex h-16 items-center gap-x-7 text-white xl:gap-x-9"
        >
            <a
                href="#content"
                className="type-small fixed top-5 left-[-99999px] z-[99999] inline-flex h-10 items-center rounded-full bg-stone px-4 text-black focus-visible:left-5"
            >
                Skip to content
            </a>
            <nav>
                <ul className="flex gap-x-7 xl:gap-x-9">
                    <RevealItem
                        as="li"
                        distance={-6}
                        blur={false}
                        className="relative lg:-top-0.5"
                    >
                        <a
                            href="/"
                            aria-label={site.name}
                            className="-mx-3 flex h-9 items-center rounded-full px-3 outline-none focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            <Logo />
                        </a>
                    </RevealItem>
                    <li className="hidden lg:block">
                        <NavMenu items={menu_items} />
                    </li>
                </ul>
            </nav>
            <div className="ml-auto flex items-center justify-end gap-x-4">
                <div className="flex items-center gap-x-2">
                    <RevealItem
                        as="span"
                        distance={-6}
                        blur={false}
                        className="hidden lg:flex"
                    >
                        <Button
                            variant="glass"
                            size="sm"
                            href={site.github_url}
                            className="min-w-15"
                        >
                            GitHub
                        </Button>
                    </RevealItem>
                    <RevealItem
                        as="span"
                        distance={-6}
                        blur={false}
                        className="flex"
                    >
                        <Button
                            variant="light"
                            size="sm"
                            href="#install"
                            className="min-w-15"
                        >
                            Install
                        </Button>
                    </RevealItem>
                </div>
                <RevealItem
                    as="span"
                    distance={-6}
                    blur={false}
                    className="flex lg:hidden"
                >
                    <button
                        type="button"
                        aria-label="Open main navigation"
                        className="relative -m-1.5 -mr-2.5 rounded-full p-1.5 text-white outline-none focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                        <TbMenu size={24} strokeWidth={1.5} aria-hidden />
                    </button>
                </RevealItem>
            </div>
        </RevealGroup>
    );
}
