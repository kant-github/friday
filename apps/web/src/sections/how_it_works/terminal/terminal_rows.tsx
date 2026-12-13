import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
    session,
    type DiffLine,
    type PlanItemState,
    type RunStatus,
    type WorkStep,
} from "./harness_story";

export function Cursor() {
    return (
        <span
            aria-hidden="true"
            className="inline-block h-[1lh] w-[1ch] animate-blink bg-neutral-800 align-top"
        />
    );
}

type BlockProps = {
    className?: string;
    children: ReactNode;
};

export function Block({ className, children }: BlockProps) {
    return <div className={cn("mt-[1lh]", className)}>{children}</div>;
}

type TreeProps = {
    rows: readonly ReactNode[];
};

function Tree({ rows }: TreeProps) {
    return (
        <>
            {rows.map((row, index) => (
                <div key={index} className="flex">
                    <span className="shrink-0 whitespace-pre text-neutral-400">
                        {index === 0 ? "  └ " : "    "}
                    </span>
                    <span className="min-w-0 break-words">{row}</span>
                </div>
            ))}
        </>
    );
}

type ShellLineProps = {
    typed: string;
    active: boolean;
};

export function ShellLine({ typed, active }: ShellLineProps) {
    return (
        <div>
            <span className="text-cyan-700">{session.cwd}</span>{" "}
            <span className="text-fuchsia-700">{session.branch}</span>{" "}
            <span className="text-emerald-700">❯</span>{" "}
            <span className="text-neutral-900">{typed}</span>
            {active && <Cursor />}
        </div>
    );
}

export function Banner() {
    return (
        <Block>
            <div>
                <span className="font-bold text-emerald-700">{">_ "}</span>
                <span className="font-bold text-neutral-900">friday</span>
                <span className="text-neutral-500"> (v{session.version})</span>
            </div>
            <div className="whitespace-pre text-neutral-500">
                {"   "}
                {session.model} · {session.cwd}
            </div>
        </Block>
    );
}

export function UserMessage({ text }: { text: string }) {
    return (
        <Block className="flex bg-neutral-100 px-[1ch] text-neutral-900">
            <span className="shrink-0 font-bold whitespace-pre">› </span>
            <span className="min-w-0 break-words">{text}</span>
        </Block>
    );
}

const plan_marks: Record<PlanItemState, string> = {
    pending: "□",
    active: "□",
    done: "✔",
};

type PlanBlockProps = {
    items: readonly { label: string; state: PlanItemState }[];
};

export function PlanBlock({ items }: PlanBlockProps) {
    return (
        <Block>
            <div>
                <span className="text-neutral-400">• </span>
                <span className="font-bold text-neutral-900">Updated Plan</span>
            </div>
            <Tree
                rows={items.map((item) => (
                    <span
                        key={item.label}
                        className={cn(
                            item.state === "done" &&
                                "text-neutral-400 line-through decoration-neutral-300",
                            item.state === "active" && "text-cyan-700",
                            item.state === "pending" && "text-neutral-700",
                        )}
                    >
                        <span
                            className={cn(
                                "inline-block no-underline",
                                item.state === "done" && "text-emerald-700",
                            )}
                        >
                            {plan_marks[item.state]}
                        </span>{" "}
                        {item.label}
                    </span>
                ))}
            />
        </Block>
    );
}

export function ApprovedLine() {
    return (
        <Block>
            <span className="text-emerald-700">✔ </span>
            <span className="text-neutral-500">You approved the plan</span>
        </Block>
    );
}

function DiffRows({ lines, more }: { lines: DiffLine[]; more: string }) {
    return (
        <>
            {lines.map((line) => (
                <div
                    key={line.number}
                    className="flex bg-emerald-600/[0.08] whitespace-pre"
                >
                    <span className="shrink-0 text-neutral-400">
                        {String(line.number).padStart(5)}{" "}
                    </span>
                    <span className="min-w-0 overflow-hidden text-emerald-800">
                        +{line.text}
                    </span>
                </div>
            ))}
            <div className="whitespace-pre text-neutral-400">
                {"      "}
                {more}
            </div>
        </>
    );
}

type StepBlockProps = {
    step: WorkStep;
    done: boolean;
    spinner: string;
    output: readonly string[];
};

export function StepBlock({ step, done, spinner, output }: StepBlockProps) {
    return (
        <Block>
            <div className="flex">
                <span
                    className={cn(
                        "shrink-0 whitespace-pre",
                        done ? "text-emerald-700" : "text-amber-600",
                    )}
                >
                    {done ? "•" : spinner}{" "}
                </span>
                <span className="min-w-0 break-words">
                    <span className="font-bold text-neutral-900">
                        {done ? step.done_verb : step.running_verb}
                    </span>
                    {step.target && (
                        <span className="text-neutral-700"> {step.target}</span>
                    )}
                    {done && step.added !== undefined && (
                        <span className="text-neutral-500">
                            {" ("}
                            <span className="text-emerald-700">
                                +{step.added}
                            </span>{" "}
                            <span className="text-red-600">
                                -{step.removed ?? 0}
                            </span>
                            {")"}
                        </span>
                    )}
                </span>
            </div>
            <div className="text-neutral-500">
                <Tree rows={output} />
            </div>
            {done && step.diff && (
                <DiffRows lines={step.diff.lines} more={step.diff.more} />
            )}
        </Block>
    );
}

type AnswerBlockProps = {
    text: string;
    streaming: boolean;
};

export function AnswerBlock({ text, streaming }: AnswerBlockProps) {
    return (
        <Block className="flex text-neutral-900">
            <span className="shrink-0 whitespace-pre text-neutral-400">• </span>
            <span className="min-w-0 break-words">
                {text}
                {streaming && <Cursor />}
            </span>
        </Block>
    );
}

export function SummaryRule({ text }: { text: string }) {
    return (
        <Block className="flex overflow-hidden whitespace-pre text-neutral-400">
            <span className="shrink-0">─ {text} </span>
            <span aria-hidden="true" className="min-w-0 flex-1 overflow-hidden">
                {"─".repeat(200)}
            </span>
        </Block>
    );
}

type StatusLineProps = {
    status: RunStatus;
    spinner: string;
};

export function StatusLine({ status, spinner }: StatusLineProps) {
    return (
        <Block>
            <span className="text-amber-600">{spinner} </span>
            <span className="text-neutral-900">{status.label}</span>
            <span className="text-neutral-500">
                {" "}
                ({status.seconds}s • esc to interrupt)
            </span>
        </Block>
    );
}
