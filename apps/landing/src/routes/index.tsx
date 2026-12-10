import { createFileRoute } from '@tanstack/react-router';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ControlSection } from './-components/control-section';
import { CtaSection } from './-components/cta-section';
import { DeskSection } from './-components/desk-section';
import { FlowSection } from './-components/flow-section';
import { HeroSection } from './-components/hero-section';
import { StatusSection } from './-components/status-section';
import { SupervisorSection } from './-components/supervisor-section';
import { ThreatSection } from './-components/threat-section';
import { TrustSection } from './-components/trust-section';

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
        <HeroSection />
        <ThreatSection />
        <DeskSection />
        <FlowSection />
        <ControlSection />
        <TrustSection />
        <SupervisorSection />
        <StatusSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
