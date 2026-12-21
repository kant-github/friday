import {
    AvailabilityChip,
    type Availability,
} from "@/components/ui/availability_chip";
import { RevealPart } from "@/components/motion/reveal_part";
import { cn } from "@/lib/utils";
import { CapabilityIcon, type CapabilityIconKind } from "./capability_icon";

const chip_halo_class =
    "relative isolate before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-10 before:rounded-full before:bg-page before:blur-[6px] before:content-['']";

export type Capability = {
    id: string;
    label: string;
    icon: CapabilityIconKind;
    availability: Availability;
};

type CapabilityItemProps = {
    capability: Capability;
    coming_label: string;
};

export function CapabilityItem({
    capability,
    coming_label,
}: CapabilityItemProps) {
    return (
        <span className="group -mx-2 flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-200 ease-standard hover:bg-black/[0.03]">
            <span className="relative flex size-7 shrink-0 items-center justify-center transition-transform duration-200 ease-standard group-hover:translate-x-0.5">
                <CapabilityIcon kind={capability.icon} />
            </span>
            <RevealPart
                as="span"
                kind="slide"
                className="my-auto type-small text-trim text-black"
            >
                {capability.label}
            </RevealPart>
            <RevealPart
                as="span"
                kind="fade"
                className={cn(
                    "ml-auto flex",
                    capability.availability === "coming" && chip_halo_class,
                )}
            >
                <AvailabilityChip
                    availability={capability.availability}
                    label={coming_label}
                />
            </RevealPart>
        </span>
    );
}
