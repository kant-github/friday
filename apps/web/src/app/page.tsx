import { MotionProvider } from "@/components/motion/motion_provider";
import { AnnouncementBar } from "@/components/layout/announcement_bar";
import { CtaBand } from "@/components/layout/cta_band";
import { SiteHeader } from "@/components/layout/site_header";
import { FaqSection } from "@/sections/faq/faq_section";
import { HarnessSection } from "@/sections/harness/harness_section";
import { HeroSection } from "@/sections/hero/hero_section";
import { HowItWorksSection } from "@/sections/how_it_works/how_it_works_section";
import { ResourcesSection } from "@/sections/resources/resources_section";
import { TimelineSection } from "@/sections/timeline/timeline_section";
import { UseCasesSection } from "@/sections/use_cases/use_cases_section";

export default function HomePage() {
    return (
        <MotionProvider>
            <AnnouncementBar />
            <SiteHeader />
            <main>
                <HeroSection />
                <HarnessSection />
                <TimelineSection />
                <UseCasesSection />
                <HowItWorksSection />
                <ResourcesSection />
                <FaqSection />
            </main>
            <CtaBand />
        </MotionProvider>
    );
}
