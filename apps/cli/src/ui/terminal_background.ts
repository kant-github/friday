export default class TerminalBackground {
    static apply(hex: string): void {
        if (!process.stdout.isTTY) {
            return;
        }
        process.stdout.write(`\u001b]11;${hex}\u0007`);
        process.on("exit", () => {
            process.stdout.write("\u001b]111\u0007");
        });
    }
}
