import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InsightPanel } from "@/components/InsightPanel";
import { PersonaShowcase } from "@/components/PersonaShowcase";
import { PlaybookGrid } from "@/components/PlaybookGrid";
import { ResourceGrid } from "@/components/ResourceGrid";
import { WorkflowTimeline } from "@/components/WorkflowTimeline";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-16 sm:px-8 lg:px-0">
      <Hero />
      <PlaybookGrid />
      <PersonaShowcase />
      <WorkflowTimeline />
      <ResourceGrid />
      <InsightPanel />
      <CallToAction />
      <Footer />
    </main>
  );
}
