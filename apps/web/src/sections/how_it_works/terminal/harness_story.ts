import { StoryTimeline, type Span, type StoryTime } from "./story_timeline";

export type DiffLine = {
    number: number;
    text: string;
};

export type WorkStep = {
    id: string;
    plan_index: number;
    running_verb: string;
    done_verb: string;
    target: string;
    added?: number;
    removed?: number;
    output: string[];
    diff?: { lines: DiffLine[]; more: string };
    span: Span;
};

export type PlanItemState = "pending" | "active" | "done";

export type ComposerState =
    | { kind: "idle" }
    | { kind: "typing"; text: string }
    | { kind: "approval"; pressed: boolean };

export type RunStatus = {
    label: string;
    seconds: number;
};

export const session = {
    version: "0.1.0",
    model: "gpt-5-codex",
    cwd: "~/projects/lumen",
    branch: "main",
    size: "96×28",
} as const;

const plan_labels = [
    'Read the "Pricing / Pro" frame from Figma',
    "Find matching components in ui/",
    "Write pricing_card.tsx",
    "Run the typecheck",
];

export class HarnessStory {
    private readonly timeline = new StoryTimeline();

    readonly launch_text = "friday";
    readonly launch = this.timeline.typing(this.launch_text, 600, 90);
    readonly app_at = this.timeline.mark(450);
    readonly task_text =
        'build the pricing card from the Figma frame "Pricing / Pro"';
    readonly task = this.timeline.typing(this.task_text, 1100, 30);
    readonly submit_at = this.timeline.mark(400);
    readonly planning = this.timeline.span(200, 1700);
    readonly approval = this.timeline.span(500, 1700);
    readonly approved_at = this.timeline.mark(250);
    readonly steps: WorkStep[] = [
        {
            id: "frame",
            plan_index: 0,
            running_verb: "Calling",
            done_verb: "Called",
            target: 'figma.get_frame("Pricing / Pro")',
            output: ["5 layers: Card, Price, FeatureList, Button, Badge"],
            span: this.timeline.span(400, 1000),
        },
        {
            id: "explore",
            plan_index: 1,
            running_verb: "Exploring",
            done_verb: "Explored",
            target: "",
            output: [
                "Read src/components/ui/card.tsx",
                "Read src/components/ui/button.tsx",
            ],
            span: this.timeline.span(350, 1300),
        },
        {
            id: "edit",
            plan_index: 2,
            running_verb: "Editing",
            done_verb: "Edited",
            target: "src/components/pricing_card.tsx",
            added: 48,
            removed: 0,
            output: [],
            diff: {
                lines: [
                    { number: 1, text: "export function PricingCard() {" },
                    { number: 2, text: "  return (" },
                    { number: 3, text: '    <Card className="gap-6 p-6">' },
                    { number: 4, text: "      <Price value={24} />" },
                ],
                more: "⋮ 44 more lines",
            },
            span: this.timeline.span(400, 1400),
        },
        {
            id: "check",
            plan_index: 3,
            running_verb: "Running",
            done_verb: "Ran",
            target: "bun run typecheck",
            output: ["$ tsc --noEmit", "0 errors"],
            span: this.timeline.span(400, 1600),
        },
    ];
    readonly answer_text =
        "Done. PricingCard uses your Card and Button, matches the frame's spacing, and the types pass.";
    readonly answer = this.timeline.typing(this.answer_text, 500, 18);
    readonly summary_at = this.timeline.mark(350);
    readonly length = this.timeline.mark(6000);
    readonly still_at = this.length - 1000;
    readonly tokens_used = "18.2k";

    composer_state(time: StoryTime): ComposerState {
        if (time.reached(this.task.start) && !time.reached(this.submit_at)) {
            return {
                kind: "typing",
                text: time.typed(this.task_text, this.task),
            };
        }
        if (time.active(this.approval)) {
            return {
                kind: "approval",
                pressed: time.reached(this.approval.end - 350),
            };
        }
        return { kind: "idle" };
    }

    run_status(time: StoryTime): RunStatus | null {
        if (!time.reached(this.submit_at) || time.reached(this.summary_at)) {
            return null;
        }
        if (time.active(this.approval)) {
            return null;
        }
        return {
            label: time.reached(this.approval.end) ? "Working" : "Thinking",
            seconds: Math.floor(this.elapsed_ms(time) / 1000),
        };
    }

    elapsed(time: StoryTime) {
        return `${(this.elapsed_ms(time) / 1000).toFixed(1)}s`;
    }

    plan(time: StoryTime) {
        return plan_labels.map((label, index) => {
            const steps = this.steps.filter(
                (step) => step.plan_index === index,
            );
            const started = steps.some((step) => time.reached(step.span.start));
            const done = steps.every((step) => time.reached(step.span.end));
            const state: PlanItemState = done
                ? "done"
                : started
                  ? "active"
                  : "pending";
            return { label, state };
        });
    }

    visible_output(step: WorkStep, time: StoryTime) {
        const count = Math.floor(
            time.progress(step.span) * step.output.length,
        );
        return step.output.slice(0, count);
    }

    context_left(time: StoryTime) {
        if (!time.reached(this.submit_at)) {
            return 100;
        }
        const finished = this.steps.filter((step) =>
            time.reached(step.span.end),
        ).length;
        return 98 - finished;
    }

    private elapsed_ms(time: StoryTime) {
        return Math.max(
            0,
            Math.min(time.now, this.summary_at) - this.submit_at,
        );
    }
}
