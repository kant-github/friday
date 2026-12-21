import type {
    CrosshairRail,
    CrosshairSize,
    CrosshairTail,
} from "@/components/separators/crosshair";

export type SampleCard = {
    id: string;
    eyebrow: string;
    title: string;
    body: string;
};

export type SampleSection = {
    id: string;
    label: string;
    size: CrosshairSize;
    rail: CrosshairRail;
    tail?: CrosshairTail;
    title?: string;
    faded?: string;
    body?: string;
    questions?: string[];
    cards?: SampleCard[];
    panel?: boolean;
    button?: string;
    align?: "right";
    dark?: boolean;
};

const timeline_cards: SampleCard[] = [
    {
        id: "harness",
        eyebrow: "December 13",
        title: "A prompt box",
        body: "A small terminal app where you type a message for the model.",
    },
    {
        id: "model",
        eyebrow: "December 13",
        title: "A model client",
        body: "It keeps the chat history and learns to read files.",
    },
    {
        id: "commands",
        eyebrow: "December 14",
        title: "Shell commands",
        body: "It runs the tests and fixes what fails.",
    },
];

const use_case_cards: SampleCard[] = [
    {
        id: "guide",
        eyebrow: "Design",
        title: "Knows good frontend design out of the box",
        body: "It follows a design guide, so the first draft already looks right.",
    },
    {
        id: "figma",
        eyebrow: "Figma",
        title: "Connect Figma and build from the real design",
        body: "It reads the frames you made, not a description of them.",
    },
    {
        id: "install",
        eyebrow: "Install",
        title: "Install in one command",
        body: "One line in your terminal and the first session starts.",
    },
];

const harness_cards: SampleCard[] = [
    {
        id: "read",
        eyebrow: "read_file",
        title: "Reads only what it needs",
        body: "Any line range, or count back from the end.",
    },
    {
        id: "exec",
        eyebrow: "exec_command",
        title: "Runs commands in your shell",
        body: "10 seconds per command, with the exit code.",
    },
    {
        id: "local",
        eyebrow: "Privacy",
        title: "Your code stays local",
        body: "Only what Friday reads goes to the model.",
    },
];

const detail_cards: SampleCard[] = [
    {
        id: "loop",
        eyebrow: "01 · Loop",
        title: "A loop you can read",
        body: "Ask the model, run tools, repeat. Up to 20 rounds a turn.",
    },
    {
        id: "events",
        eyebrow: "02 · Events",
        title: "Ops in, events out",
        body: "The core never draws. It only sends events to the screen.",
    },
    {
        id: "approval",
        eyebrow: "03 · Approval",
        title: "Asks before it acts",
        body: "Risky tools pause the turn until you say yes.",
    },
];

export const timeline_sample: SampleSection = {
    id: "timeline",
    label: "Timeline",
    size: "full",
    rail: "right",
    title: "Timeline",
    faded: "small steps, each one shipped and tested",
    body: "The harness starts as a small terminal app. Each step adds one thing, and each one is tested before the next begins.",
    cards: timeline_cards,
};

export const use_cases_sample: SampleSection = {
    id: "use_cases",
    label: "Use cases",
    size: "full",
    rail: "left",
    title: "What Friday does for you",
    faded: "from one install line to real design",
    body: "Friday lives in your terminal. It reads your code, runs your commands, and builds UI in the stack you already use.",
    cards: use_case_cards,
};

export const harness_sample: SampleSection = {
    id: "harness",
    label: "Harness",
    size: "full",
    rail: "right",
    title: "Everything the harness can reach",
    faded: "files, commands, and the tools around your model",
    body: "Friday reads your code, runs your commands, and keeps the chat history between turns. Everything runs on your machine.",
    cards: harness_cards,
};

export const details_sample: SampleSection = {
    id: "details",
    label: "Details",
    size: "full",
    rail: "left",
    cards: detail_cards,
};

export const how_it_works_sample: SampleSection = {
    id: "how_it_works",
    label: "How it works",
    size: "full",
    rail: "left",
    title: "How Friday works",
    faded: "one loop: think, use a tool, read the result",
    body: "The model thinks, picks a tool, and reads what comes back. Then it does that again until the job is done.",
    panel: true,
};

export const pitch_sample: SampleSection = {
    id: "pitch",
    label: "Resources",
    size: "full",
    rail: "right",
    tail: "long",
    title: "Stop describing your UI in long prompts and hoping it comes out right.",
    faded: "Start shipping it from your terminal today, in the stack you already use.",
    align: "right",
};

export const faq_sample: SampleSection = {
    id: "faq",
    label: "FAQ",
    size: "full",
    rail: "middle",
    title: "Frequently asked questions",
    faded: "short answers before you install",
    questions: [
        "What is Friday?",
        "Does my code leave my machine?",
        "Which model does it use?",
        "Can it edit files yet?",
    ],
};

export const install_sample: SampleSection = {
    id: "install",
    label: "Install",
    size: "full",
    rail: "right",
    title: "Install Friday in one command",
    faded: "and start your first session",
    button: "Install Friday",
    dark: true,
};

export const page_samples: SampleSection[] = [
    use_cases_sample,
    harness_sample,
    how_it_works_sample,
    pitch_sample,
    faq_sample,
];
