import { createFileRoute } from '@tanstack/react-router';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ChecksSection } from './-components/checks-section';
import { CtaSection } from './-components/cta-section';
import { DemoRecordsProvider } from './-components/demo-records';
import { DemoSection } from './-components/demo-section';
import { DeploymentSection } from './-components/deployment-section';
import { HeroSection } from './-components/hero-section';
import { JourneySection } from './-components/journey-section';
import { RoadmapSection } from './-components/roadmap-section';
import { SecuritySection } from './-components/security-section';
import { SupervisorSection } from './-components/supervisor-section';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <div id="top">
      <a
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <DemoRecordsProvider>
          <HeroSection />
          <JourneySection />
          <DemoSection />
          <SupervisorSection />
          <SecuritySection />
          <ChecksSection />
          <RoadmapSection />
          <DeploymentSection />
          <CtaSection />
        </DemoRecordsProvider>
      </main>
      <SiteFooter />
    </div>
  );
}
