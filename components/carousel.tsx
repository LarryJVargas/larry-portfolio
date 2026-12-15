"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { labels, projects, tr, type Locale } from "@/lib/content";
import { ProjectVisual } from "./project-visual";

export function ProjectCarousel({ locale }: { locale: Locale }) {
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!carousel) return;
    const sync = () => setActive(carousel.selectedScrollSnap());
    carousel.on("select", sync).on("reInit", sync);
    return () => {
      carousel.off("select", sync).off("reInit", sync);
    };
  }, [carousel]);

  return (
    <section className="tile projects" id="projects" aria-labelledby="projects-title">
      <div className="tile-heading">
        <h2 id="projects-title">{tr(locale, labels.projects)}</h2>
        <div className="carousel-controls">
          <button type="button" disabled={!carousel} aria-label={tr(locale, labels.previous)} onClick={() => carousel?.scrollPrev()}><ArrowLeft size={16} aria-hidden="true" /></button>
          <button type="button" disabled={!carousel} aria-label={tr(locale, labels.next)} onClick={() => carousel?.scrollNext()}><ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={viewport} className="carousel-viewport">
        <div className="carousel-track">
          {projects.map((project, index) => (
            <div key={project.slug} className="carousel-slide" inert={active !== index} aria-hidden={active !== index}>
              <ProjectVisual project={project} locale={locale} />
              <p className="eyebrow project-status">{tr(locale, project.status)}</p>
              <h3>{project.title}</h3>
              <p className="muted project-summary">{tr(locale, project.summary)}</p>
              <Link className="text-link" href={`/${locale}/projects/${project.slug}`}>{tr(locale, labels.caseStudy)} <ArrowUpRight size={15} aria-hidden="true" /></Link>
              {project.demo && <a className="text-link" style={{ marginInlineStart: 12 }} href={project.demo}>{tr(locale, ["Ver demo", "Live demo"])} <ArrowUpRight size={15} aria-hidden="true" /></a>}
              {project.listing && <a className="text-link" style={{ marginInlineStart: 12 }} href={project.listing} target="_blank" rel="noreferrer">{tr(locale, ["Ver en Agensi", "View on Agensi"])} <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-footer">
        <div className="carousel-dots">{projects.map((project, index) => (
          <button type="button" key={project.slug} disabled={!carousel} onClick={() => carousel?.scrollTo(index)} aria-label={project.title} aria-current={index === active ? "true" : undefined}><span /></button>
        ))}</div>
        <span className="eyebrow" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} <span className="sr-only">{projects[active].title}</span></span>
      </div>
    </section>
  );
}
