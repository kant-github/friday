import { SectionFrame } from "@/components/ui/section_frame";
import { site } from "@/lib/site";
import { DetailCard, type Detail } from "./detail_card";

const details: Detail[] = [
    {
        id: "loop",
        eyebrow: "01 · Loop",
        icon: "loop",
        title: "A loop you can read",
        body: "Ask the model, run tools, repeat. Up to 20 rounds a turn. The core never draws, it only sends events to the screen.",
        shape: "wide",
        place: "lg:col-start-1 lg:row-start-1",
        index: 0,
    },
    {
        id: "control",
        eyebrow: "02 · Control",
        icon: "approval",
        title: "Your yes, your account",
        body: "Risky tools pause the turn until you say yes. It runs on your ChatGPT account, the same way as Codex CLI. Pick a model with FRIDAY_MODEL.",
        shape: "tall",
        place: "lg:col-start-3 lg:row-span-2 lg:row-start-1",
        index: 2,
    },
    {
        id: "read",
        eyebrow: "03 · read_file",
        icon: "file",
        title: "Reads only what it needs",
        body: "Any line range, or count back from the end.",
        place: "lg:col-start-4 lg:row-start-1",
        index: 3,
    },
    {
        id: "exec",
        eyebrow: "04 · exec_command",
        icon: "terminal",
        title: "Runs commands in your shell",
        body: "10 seconds per command, with the exit code.",
        place: "lg:col-start-5 lg:row-start-1",
        index: 4,
    },
    {
        id: "trim",
        eyebrow: "05 · Output",
        icon: "trim",
        title: "Cuts long output in the middle",
        body: "Keeps the start and the end. Drops the noise.",
        place: "lg:col-start-1 lg:row-start-2",
        index: 0,
    },
    {
        id: "errors",
        eyebrow: "06 · Errors",
        icon: "errors",
        title: "A failed tool is not a crash",
        body: "The error goes back to the model so it can fix it.",
        place: "lg:col-start-2 lg:row-start-2",
        index: 1,
    },
    {
        id: "memory",
        eyebrow: "07 · Memory",
        icon: "lock",
        title: "Simple memory, local code",
        body: `The message list is the memory, sent again each round. Only what ${site.name} reads goes to the model.`,
        shape: "wide",
        place: "lg:col-start-4 lg:row-start-2",
        index: 3,
    },
];

export function DetailsSection() {
    return (
        <SectionFrame
            id="details"
            container_class_name="flow-root pt-16 sm:pt-20"
        >
            <ul className="-mx-px grid grid-cols-2 gap-(--gutter) px-(--gutter) lg:auto-rows-fr lg:grid-cols-5">
                {details.map((detail) => (
                    <DetailCard key={detail.id} detail={detail} />
                ))}
            </ul>
        </SectionFrame>
    );
}
