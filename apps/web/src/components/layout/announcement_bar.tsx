import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { TbChevronRight } from "react-icons/tb";
import { site } from "@/lib/site";

const announcement = {
    short_text: "Figma connector is coming",
    long_text: `The Figma connector is coming to ${site.name}. Turn frames into real components.`,
    action_label: "Follow along",
    action_aria_label: `Follow the ${site.name} timeline`,
    href: "#timeline",
} as const;

function CornerLeft() {
    return (
        <svg
            viewBox="0 0 20 22"
            className="absolute -bottom-5 left-0 w-5 text-black"
            aria-hidden="true"
        >
            <path
                d="M20 2C8.95431 2 0 10.9543 0 22V0H20V2Z"
                fill="currentColor"
            />
        </svg>
    );
}

function CornerRight() {
    return (
        <svg
            viewBox="0 0 20 22"
            className="absolute right-0 -bottom-5 w-5 text-black"
            aria-hidden="true"
        >
            <path
                d="M0 2C11.0457 2 20 10.9543 20 22V0H0V2Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function AnnouncementBar() {
    return (
        <div className="relative z-50 flex min-h-12 items-center justify-center px-4 py-2">
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-x-0 bottom-0 h-[0.5px] bg-black/10" />
                <CornerLeft />
                <CornerRight />
            </div>
            <Reveal
                trigger="mount"
                distance={-6}
                className="relative flex items-center"
            >
                <p className="type-small text-white">
                    <span className="md:hidden">{announcement.short_text}</span>
                    <span className="hidden md:inline">
                        {announcement.long_text}
                    </span>
                </p>
                <div className="ml-4 flex">
                    <span className="hidden sm:flex">
                        <Button
                            variant="glass"
                            size="xs"
                            href={announcement.href}
                            label={announcement.action_aria_label}
                        >
                            {announcement.action_label}
                        </Button>
                    </span>
                    <span className="flex sm:hidden">
                        <Button
                            variant="glass"
                            size="xs"
                            icon_only
                            href={announcement.href}
                            label={announcement.action_aria_label}
                            className="h-6"
                        >
                            <TbChevronRight
                                size={14}
                                strokeWidth={1.5}
                                aria-hidden
                            />
                        </Button>
                    </span>
                </div>
            </Reveal>
        </div>
    );
}
