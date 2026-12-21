import { MotionProvider } from "@/components/motion/motion_provider";
import { AnnouncementBar } from "@/components/layout/announcement_bar";
import { ContentSheet } from "@/components/layout/content_sheet";
import { FooterReveal } from "@/components/layout/footer_reveal";
import { CtaBand } from "@/components/layout/cta_band";
import { SiteHeader } from "@/components/layout/site_header";
import { DetailsSection } from "@/sections/details/details_section";
import { FaqSection } from "@/sections/faq/faq_section";
import { HarnessSection } from "@/sections/harness/harness_section";
import { HeroSection } from "@/sections/hero/hero_section";
import { HowItWorksSection } from "@/sections/how_it_works/how_it_works_section";
import { PitchSection } from "@/sections/pitch/pitch_section";
import { ResourcesSection } from "@/sections/resources/resources_section";
import { ShowcaseSection } from "@/sections/showcase/showcase_section";
import { TimelineSection } from "@/sections/timeline/timeline_section";
import { UseCasesSection } from "@/sections/use_cases/use_cases_section";
import { VoyageSection } from "@/sections/voyage/voyage_section";

export default function HomePage() {
    return (
        <MotionProvider>
            <AnnouncementBar />
            <SiteHeader />
            <main>
                <HeroSection />
                <ContentSheet>
                    <TimelineSection />
                    <UseCasesSection />
                    <ShowcaseSection />
                    <HowItWorksSection />
                    <PitchSection>
                        <ResourcesSection />
                    </PitchSection>
                    <HarnessSection />
                    <DetailsSection />
                    <FaqSection />
                    <VoyageSection />
                </ContentSheet>
            </main>
            <FooterReveal>
                <CtaBand />
            </FooterReveal>
        </MotionProvider>
    );
}
