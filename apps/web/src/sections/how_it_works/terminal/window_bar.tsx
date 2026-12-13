import { session } from "./harness_story";

const light_colors = ["#ff5f57", "#febc2e", "#28c840"];

export function WindowBar() {
    return (
        <div className="relative flex h-10 flex-none items-center border-b border-black/10 bg-linear-to-b from-[#f1efed] to-[#e6e4e1] px-4">
            <div className="flex gap-2" aria-hidden="true">
                {light_colors.map((color) => (
                    <span
                        key={color}
                        className="size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/18%)]"
                        style={{ backgroundColor: color }}
                    />
                ))}
            </div>
            <span className="absolute inset-x-24 truncate text-center type-micro text-neutral-600">
                friday — {session.cwd} — {session.size}
            </span>
            <span className="ml-auto hidden type-micro text-neutral-400 sm:inline">
                ⌥⌘1
            </span>
        </div>
    );
}
