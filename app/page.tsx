import { DocumentationProvider } from '@/components/primitives/DocumentationLink';
import SectionCard from '@/components/primitives/SectionCard';
import IntroSection from '@/components/page-sections/IntroSection';
import GlossarySection from '@/components/page-sections/GlossarySection';
import ConnectorChart from '@/components/charts/ConnectorChart';
import DataChart from '@/components/charts/DataChart';
import PowerChart from '@/components/charts/PowerChart';

export default function Home() {
  return (
    <DocumentationProvider>
    <main className="max-w-8xl mx-auto px-2 py-6 space-y-4">
      <h1 className="text-lg font-bold tracking-[3px] text-accent uppercase mb-2">
        USB Standards
      </h1>

      <SectionCard label="INTRODUCTION">
        <IntroSection />
      </SectionCard>

      <SectionCard label="GLOSSARY" initiallyExpanded={false}>
        <GlossarySection />
      </SectionCard>

      <SectionCard label="CONNECTORS">
        <ConnectorChart />
      </SectionCard>

      <SectionCard label="DATA PROTOCOLS">
        <DataChart />
      </SectionCard>

      <SectionCard label="POWER PROTOCOLS">
        <PowerChart />
      </SectionCard>
    </main>
    </DocumentationProvider>
  );
}
