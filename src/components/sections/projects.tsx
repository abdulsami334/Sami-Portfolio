"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { projects } from "@/data/portfolio";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const flagshipProjects = projects.filter((project) => project.tier === "flagship");
const moreProjects = projects.filter((project) => project.tier === "more");

export function ProjectsSection() {
  return (
    <section id="projects" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Featured Projects" title="Projects presented as engineering products." description="Each case study shows the problem, the architecture, what went wrong, and the decisions that fixed it." />
        <div className="grid gap-5">
          {flagshipProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="group overflow-hidden rounded-lg border border-l-4 border-l-accent bg-card"
            >
              <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-80 border-b bg-background/50 p-6 lg:border-b-0 lg:border-r">
                  <div className="absolute inset-0 premium-grid opacity-60" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
                        <Badge className="border-accent/50 text-accent">Flagship</Badge>
                        <Badge>{project.category}</Badge>
                        <Badge>{project.status}</Badge>
                        {project.ownership ? <Badge>{project.ownership}</Badge> : null}
                      </div>
                      <h3 className="mt-6 text-3xl font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-4 leading-7 text-muted-foreground">{project.description}</p>
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      {project.metrics.slice(0, 4).map((metric) => (
                        <div key={metric} className="rounded-md border bg-card/70 p-3 text-sm font-medium">
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid gap-5 md:grid-cols-2">
                    <InfoBlock title="Problem" value={project.problem} />
                    <InfoBlock title="Solution" value={project.solution} />
                  </div>
                  <InfoBlock title="Architecture" value={project.architecture} className="mt-5" />
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <ListBlock title="Challenges" items={project.challenges} />
                    <ListBlock title="Engineering decisions" items={project.decisions} />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <ProjectLinks project={project} className="mt-6" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">More projects</p>
          <h3 className="text-2xl font-semibold tracking-tight">Mobile apps and smaller builds</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col rounded-lg border bg-card p-6 transition-transform hover:-translate-y-1"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{project.category}</Badge>
                  <Badge>{project.status}</Badge>
                  {project.ownership ? <Badge>{project.ownership}</Badge> : null}
                </div>
                <h4 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h4>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                  {project.metrics.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <ProjectLinks project={project} className="mt-auto pt-6" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectLinks({ project, className }: Readonly<{ project: Project; className?: string }>) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {project.links.live ? (
        <Button asChild variant="accent" className="rounded-full">
          <a href={project.links.live} target="_blank" rel="noreferrer">
            Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      ) : null}
      {project.links.github ? (
        <Button asChild variant="outline" className="rounded-full">
          <a href={project.links.github} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" />
            {project.links.githubBackend ? "App code" : "GitHub"}
          </a>
        </Button>
      ) : null}
      {project.links.githubBackend ? (
        <Button asChild variant="outline" className="rounded-full">
          <a href={project.links.githubBackend} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" />
            API code
          </a>
        </Button>
      ) : null}
      {project.note ? (
        <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted-foreground">
          <Lock className="h-4 w-4" />
          {project.note}
        </span>
      ) : null}
    </div>
  );
}

function InfoBlock({ title, value, className }: Readonly<{ title: string; value: string; className?: string }>) {
  return (
    <div className={className}>
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">{title}</p>
      <p className="text-sm leading-7 text-muted-foreground">{value}</p>
    </div>
  );
}

function ListBlock({ title, items }: Readonly<{ title: string; items: string[] }>) {
  return (
    <div>
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">{title}</p>
      <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
