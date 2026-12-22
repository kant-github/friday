import type { ReactNode } from "react";
import { Text, useAnimation } from "ink";
import { color, glyph } from "./theme";

type Wrap = "wrap" | "truncate-end" | "truncate-middle";

interface TypeProps {
    children: ReactNode;
    tone?: string;
    wrap?: Wrap;
}

export function Title({ children, tone = color.text, wrap }: TypeProps) {
    return (
        <Text color={tone} bold wrap={wrap}>
            {children}
        </Text>
    );
}

export function Body({ children, tone = color.text, wrap }: TypeProps) {
    return (
        <Text color={tone} wrap={wrap}>
            {children}
        </Text>
    );
}

export function Label({ children, tone = color.brand, wrap }: TypeProps) {
    return (
        <Text color={tone} bold wrap={wrap}>
            {children}
        </Text>
    );
}

export function Muted({ children, tone = color.muted, wrap }: TypeProps) {
    return (
        <Text color={tone} wrap={wrap}>
            {children}
        </Text>
    );
}

export function Hint({ children, tone = color.faint, wrap }: TypeProps) {
    return (
        <Text color={tone} wrap={wrap}>
            {children}
        </Text>
    );
}

export function Code({ children, tone = color.code, wrap }: TypeProps) {
    return (
        <Text color={tone} wrap={wrap}>
            {children}
        </Text>
    );
}

export function Key({ children, tone = color.text }: TypeProps) {
    return (
        <Text color={tone} bold>
            {children}
        </Text>
    );
}

export function Rule({ width }: { width: number }) {
    return <Text color={color.line}>{glyph.rule.repeat(Math.max(0, width))}</Text>;
}

export function Spinner({ tone = color.brand }: { tone?: string }) {
    const { frame } = useAnimation({ interval: 80 });
    return <Text color={tone}>{glyph.spinner[frame % glyph.spinner.length]}</Text>;
}
