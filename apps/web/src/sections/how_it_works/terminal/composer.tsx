import { cn } from "@/lib/utils";
import { session, type ComposerState } from "./harness_story";
import { Block } from "./terminal_rows";

const placeholder = "Ask friday to do anything";

function InverseChar({ char }: { char: string }) {
    return (
        <span className="relative">
            {char}
            <span
                aria-hidden="true"
                className="absolute inset-0 animate-blink bg-neutral-800 text-neutral-100"
            >
                {char}
            </span>
        </span>
    );
}

function ApprovalMenu({ pressed }: { pressed: boolean }) {
    return (
        <Block className="whitespace-pre">
            <div className="font-bold text-neutral-900">
                {"  "}Run this plan?
            </div>
            <div className="h-[1lh]" />
            <div>
                <span
                    className={cn(
                        pressed
                            ? "bg-neutral-900 text-white"
                            : "text-cyan-700",
                    )}
                >
                    › 1. Yes, run it
                </span>
            </div>
            <div className="text-neutral-600">
                {"  "}2. No, tell friday what to change
            </div>
            <div className="h-[1lh]" />
            <div className="text-neutral-400">
                {"  "}enter to confirm · esc to cancel
            </div>
        </Block>
    );
}

type ComposerProps = {
    state: ComposerState;
    context_left: number;
};

export function Composer({ state, context_left }: ComposerProps) {
    if (state.kind === "approval") {
        return <ApprovalMenu pressed={state.pressed} />;
    }
    return (
        <Block>
            <div className="flex bg-neutral-100 px-[1ch] py-[1lh]">
                <span className="shrink-0 font-bold whitespace-pre text-neutral-900">
                    ›{" "}
                </span>
                {state.kind === "typing" ? (
                    <span className="min-w-0 break-words text-neutral-900">
                        {state.text}
                        <InverseChar char=" " />
                    </span>
                ) : (
                    <span className="min-w-0 truncate text-neutral-400">
                        <InverseChar char={placeholder.slice(0, 1)} />
                        {placeholder.slice(1)}
                    </span>
                )}
            </div>
            <div className="truncate pl-[3ch] text-neutral-800">
                {session.model}
                <span className="text-neutral-500">
                    {" "}
                    · {context_left}% context left · {session.cwd}
                </span>
            </div>
            <div className="pl-[3ch] text-neutral-400">
                <span className="text-neutral-500">ctrl+c</span> to quit
            </div>
        </Block>
    );
}
