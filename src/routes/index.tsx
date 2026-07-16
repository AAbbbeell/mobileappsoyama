import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/hero";
import {
  FeaturedProjects,
  ProcessSection,
  SkillsSection,
  ToolsSection,
  TestimonialsSection,
  AboutSnippet,
  GallerySection,
  ContactCta,
} from "@/components/portfolio/sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ProcessSection />
      <SkillsSection />
      <AboutSnippet />
      <ToolsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactCta />
    </>
  );
}
