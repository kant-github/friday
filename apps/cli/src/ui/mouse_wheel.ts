export type WheelListener = (lines: number) => void;

export default class MouseWheel {
    static readonly pattern = /\u001b\[<(\d+);\d+;\d+[Mm]/g;
    static readonly listeners = new Set<WheelListener>();

    static enable(): () => void {
        const stdin = process.stdin;
        if (!process.stdout.isTTY) {
            return () => {};
        }
        const original_read = stdin.read;
        stdin.read = function (this: typeof stdin, size?: number) {
            const chunk: unknown = original_read.call(this, size);
            if (chunk !== null && chunk !== undefined) {
                MouseWheel.scan(String(chunk));
            }
            return chunk;
        } as typeof stdin.read;
        const disable = () => {
            process.stdout.write("\u001b[?1006l\u001b[?1000l");
        };
        process.stdout.write("\u001b[?1000h\u001b[?1006h");
        process.on("exit", disable);
        return () => {
            stdin.read = original_read;
            process.off("exit", disable);
            disable();
        };
    }

    static listen(listener: WheelListener): () => void {
        MouseWheel.listeners.add(listener);
        return () => {
            MouseWheel.listeners.delete(listener);
        };
    }

    static scan(text: string): void {
        let lines = 0;
        for (const match of text.matchAll(MouseWheel.pattern)) {
            const button = Number(match[1]);
            if (button === 64) {
                lines += 1;
            }
            if (button === 65) {
                lines -= 1;
            }
        }
        if (lines === 0) {
            return;
        }
        for (const listener of MouseWheel.listeners) {
            listener(lines);
        }
    }
}
