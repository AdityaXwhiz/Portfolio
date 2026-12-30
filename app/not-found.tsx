import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { EditorialLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading, EditorialText, Eyebrow } from "@/components/ui/Typography";

export default function NotFound() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 items-center py-32"
      >
        <Container>
          <div className="space-y-6">
            <Eyebrow index="404">Route Not Found</Eyebrow>
            <DisplayHeading as="h1" variant="statement">
              This page doesn&apos;t exist.
            </DisplayHeading>
            <EditorialText muted>
              The link may have moved or been mistyped. You can head back to the homepage
              or browse the project archive.
            </EditorialText>
            <div className="flex flex-wrap gap-3 pt-2">
              <EditorialLink href="/" variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to home</span>
              </EditorialLink>
              <EditorialLink href="/work" variant="secondary">
                <span>Browse all projects</span>
              </EditorialLink>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
