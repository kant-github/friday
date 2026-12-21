import type { Metadata } from "next";
import { MotionProvider } from "@/components/motion/motion_provider";
import { AnatomyShowcase } from "@/sections/separators/anatomy_showcase";
import { CrosshairLayout } from "@/sections/separators/crosshair_layout";
import { DarkShowcase } from "@/sections/separators/dark_showcase";
import { GroupHeading } from "@/sections/separators/group_heading";
import { PositionsShowcase } from "@/sections/separators/positions_showcase";
import { SizesShowcase } from "@/sections/separators/sizes_showcase";

export const metadata: Metadata = {
    title: "Crosshair · Friday",
};

export default function SeparatorsPage() {
    return (
        <MotionProvider>
            <main className="bg-stone pb-32">
                <GroupHeading
                    as="h1"
                    title="Crosshair"
                    faded="one mark that opens every section"
                />
                <div className="pt-16 sm:pt-20">
                    <AnatomyShowcase />
                </div>
                <GroupHeading
                    title="Three positions"
                    faded="the rail only goes where content already lines up"
                />
                <PositionsShowcase />
                <GroupHeading
                    title="Three sizes"
                    faded="full, compact and quiet"
                />
                <SizesShowcase />
                <GroupHeading
                    title="Dark sections"
                    faded="the same mark on the footer band"
                />
                <DarkShowcase />
                <GroupHeading
                    title="The whole page"
                    faded="every section of the landing page, in order"
                />
                <div className="pt-16 sm:pt-20">
                    <CrosshairLayout />
                </div>
            </main>
        </MotionProvider>
    );
}
