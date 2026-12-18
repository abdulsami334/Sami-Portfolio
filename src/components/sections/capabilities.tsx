import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { capabilities, capabilitiesIntro, profile, solutionExample } from "@/data/portfolio";

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={capabilitiesIntro.eyebrow} title={capabilitiesIntro.title} description={capabilitiesIntro.description} />

        <div className="grid gap-5 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 0.06} className="flex flex-col rounded-lg border bg-card p-6 transition-transform hover:-translate-y-1">
              <capability.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{capability.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{capability.tagline}</p>
              <ul className="mt-5 space-y-2 text-sm leading-6">
                {capability.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <div className="rounded-md border bg-background/50 p-4">
                  <p className="mb-1 font-mono text-xs uppercase tracking-[0.22em] text-accent">{capability.proofLabel}</p>
                  <p className="text-sm leading-6 text-muted-foreground">{capability.proof}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="relative mt-8 overflow-hidden rounded-lg border bg-card">
          <div className="absolute inset-0 premium-grid opacity-40" />
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{solutionExample.eyebrow}</span>
              <Badge className="whitespace-normal border-accent/50 text-left text-accent">{solutionExample.badge}</Badge>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{solutionExample.title}</h3>
            <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{solutionExample.problem}</p>

            <ol className="mt-8 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
              {solutionExample.steps.map((step, index) => (
                <li key={step.title} className="rounded-md border bg-background/60 p-4">
                  <span className="font-mono text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-semibold">{step.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">Possible stack</span>
              {solutionExample.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-muted-foreground">{solutionExample.closing}</p>
          </div>
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-lg font-medium">Have a workflow like this?</p>
          <Button asChild variant="accent" className="rounded-full">
            <a href={`mailto:${profile.email}`}>
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
