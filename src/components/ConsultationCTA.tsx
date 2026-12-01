import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ConsultationCTA() {
  return (
    <section className="border-t border-border bg-warm-white py-12 md:py-16" aria-labelledby="consultation-cta-heading">
      <div className="container mx-auto flex flex-col items-start justify-between gap-7 px-5 md:px-8 lg:flex-row lg:items-center lg:gap-12">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[.16em] text-secondary">Free online consultation</p>
          <h2 id="consultation-cta-heading" className="font-serif text-3xl font-medium leading-tight md:text-4xl">A little closer to your next smile.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Have a question about your smile? Tell us what you have in mind, add up to 10 optional photos and our team will get in touch to discuss your options. No obligation to proceed.</p>
        </div>
        <Button asChild size="lg" className="w-full whitespace-normal text-center sm:w-auto lg:shrink-0"><Link to="/free-consultation">Request a free consultation</Link></Button>
      </div>
    </section>
  );
}
