const APPROX_CHARS_PER_TOKEN = 4;

export function approx_tokens(text: string): number {
    return Math.ceil(text.length / APPROX_CHARS_PER_TOKEN);
}

export function truncate_middle(text: string, max_tokens: number): string {
    const max_chars = max_tokens * APPROX_CHARS_PER_TOKEN;
    if (text.length <= max_chars) return text;

    const head_chars = Math.floor(max_chars / 2);
    const tail_chars = max_chars - head_chars;
    const removed_tokens = approx_tokens(text) - max_tokens;

    const head = text.slice(0, head_chars);
    const tail = text.slice(text.length - tail_chars);
    return `${head}\n…${removed_tokens} tokens truncated…\n${tail}`;
}