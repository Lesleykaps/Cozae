import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";

const faqs = [
  {
    q: "How long does a Cozae piece take to ship?",
    a: "Each piece is made-to-order in our workshop, so production takes 4–6 weeks. Delivery is white-glove and scheduled with you in advance — we'll never leave a sofa on a doorstep.",
  },
  {
    q: "What woods do you work with?",
    a: "We work primarily with FSC-certified European oak, walnut, and ash. Specialty species are available on request for bespoke commissions.",
  },
  {
    q: "Can I commission a custom piece?",
    a: "Yes — our atelier accepts a small number of bespoke commissions each quarter. Start with our intake form and we'll match you with a maker within five business days.",
  },
  {
    q: "What's covered by the 50-year guarantee?",
    a: "Structural joinery and frame integrity are covered for fifty years from delivery. Upholstery, finish wear, and consumables follow a separate three-year warranty.",
  },
  {
    q: "Do you ship internationally?",
    a: "We ship across the EU, UK, and continental US. Reach out via the contact form for quotes elsewhere — we route through trusted freight partners.",
  },
];

export function Faq() {
  return (
    <section className="bg-bone pb-24 lg:pb-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">
              Questions?
            </p>
            <h2 className="font-display text-4xl tracking-tight md:text-5xl">
              Look here.
            </h2>
            <p className="mt-4 max-w-sm text-sm text-muted">
              The most common questions we hear before a first order. Can&rsquo;t
              find yours? Reach the atelier directly.
            </p>
          </div>
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  );
}
