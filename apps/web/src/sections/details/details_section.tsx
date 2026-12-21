import { SectionFrame } from "@/components/ui/section_frame";
import { site } from "@/lib/site";
import { DetailCard, type Detail } from "./detail_card";

const cards_per_row = 5;

const details: Detail[] = [
    {
        id: "loop",
        eyebrow: "01 · Loop",
        icon: "loop",
        title: "A loop you can read",
        body: "Ask the model, run tools, repeat. Up to 20 rounds a turn.",
    },
    {
        id: "events",
        eyebrow: "02 · Events",
        icon: "events",
        title: "Ops in, events out",
        body: "The core never draws. It only sends events to the screen.",
    },
    {
        id: "approval",
        eyebrow: "03 · Approval",
        icon: "approval",
        title: "Asks before it acts",
        body: "Risky tools pause the turn until you say yes.",
    },
    {
        id: "read",
        eyebrow: "04 · read_file",
        icon: "file",
        title: "Reads only what it needs",
        body: "Any line range, or count back from the end.",
    },
    {
        id: "exec",
        eyebrow: "05 · exec_command",
        icon: "terminal",
        title: "Runs commands in your shell",
        body: "10 seconds per command, with the exit code.",
    },
    {
        id: "trim",
        eyebrow: "06 · Output",
        icon: "trim",
        title: "Cuts long output in the middle",
        body: "Keeps the start and the end. Drops the noise.",
    },
    {
        id: "errors",
        eyebrow: "07 · Errors",
        icon: "errors",
        title: "A failed tool is not a crash",
        body: "The error goes back to the model so it can fix it.",
    },
    {
        id: "model",
        eyebrow: "08 · Model",
        icon: "model",
        title: "Uses your ChatGPT account",
        body: "Same way as Codex CLI. Pick one with FRIDAY_MODEL.",
    },
    {
        id: "history",
        eyebrow: "09 · Memory",
        icon: "history",
        title: "The message list is the memory",
        body: "Every message and tool result is sent each round.",
    },
    {
        id: "local",
        eyebrow: "10 · Privacy",
        icon: "lock",
        title: "Your code stays local",
        body: `Only what ${site.name} reads goes to the model.`,
    },
];

export function DetailsSection() {
    return (
        <SectionFrame
            id="details"
            container_class_name="flow-root pt-16 sm:pt-20"
        >
            <ul className="-mx-px grid grid-cols-2 gap-(--gutter) px-(--gutter) lg:grid-cols-5">
                {details.map((detail, index) => (
                    <DetailCard
                        key={detail.id}
                        detail={detail}
                        index={index % cards_per_row}
                    />
                ))}
            </ul>
        </SectionFrame>
    );
}
