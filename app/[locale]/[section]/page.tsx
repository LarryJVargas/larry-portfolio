import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/project-visual";
import { Contact, RouteLink, Socials } from "@/components/shared";
import {
  isLocale,
  labels,
  profile,
  projects,
  qaAreas,
  tr,
} from "@/lib/content";

const sections = [
  "development",
  "quality-assurance",
  "projects",
  "about",
  "contact",
];
type Props = { params: Promise<{ locale: string; section: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default async function Section({ params }: Props) {
  const { locale, section } = await params;
  if (!isLocale(locale) || !sections.includes(section)) notFound();
  const root = `/${locale}`;
  const dev = section === "development";
  const title = {
    development: "Software Development",
    "quality-assurance": "Quality Assurance",
    projects: tr(locale, labels.work),
    about: tr(locale, labels.about),
    contact: tr(locale, labels.contact),
  }[section];
  return (
    <article className="inner">
      <Link className="text-link" href={root}>
        ← {tr(locale, labels.home)}
      </Link>
      <h1>{title}</h1>
      {dev && <p className="intro">{tr(locale, profile.dev)}</p>}
      {(dev || section === "projects") && (
        <div className="catalog">
          {projects.map((project) => (
            <section className="tile" key={project.slug}>
              <ProjectVisual project={project} locale={locale} />
              <p className="eyebrow green">{tr(locale, project.status)}</p>
              <h2>{project.title}</h2>
              <p className="muted">{tr(locale, project.summary)}</p>
              <RouteLink href={`${root}/projects/${project.slug}`}>
                {tr(locale, labels.caseStudy)}
              </RouteLink>
            </section>
          ))}
        </div>
      )}
      {section === "quality-assurance" && (
        <>
          <p className="intro">{tr(locale, profile.qa)}</p>
          <h2>QA Lab</h2>
          <div className="catalog qa-catalog">
            {qaAreas.map((area) => (
              <section key={area.slug} className="tile">
                <h3>{tr(locale, area.title)}</h3>
                <p className="muted">{tr(locale, area.description)}</p>
                <ul className="tags">
                  {area.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <RouteLink href={`${root}/qa/${area.slug}`}>
                  {tr(locale, ["Ver metodología", "View methodology"])}
                </RouteLink>
              </section>
            ))}
          </div>
        </>
      )}
      {section === "about" && (
        <>
          <p className="intro">
            {tr(locale, profile.about)} {tr(locale, profile.focus)}
          </p>
          <section className="tile">
            <h2>{tr(locale, labels.journey)}</h2>
            <ol className="timeline">
              <li>
                <strong>QA Functional Testing Trainee</strong>
                <span>a1qa · 2026</span>
              </li>
              <li>
                <strong>
                  {tr(locale, ["Proyectos Full Stack", "Full Stack projects"])}
                </strong>
                <span>
                  {tr(locale, [
                    "Proyectos personales y académicos · Aplicaciones web y APIs",
                    "Personal and academic projects · Web applications and APIs",
                  ])}
                </span>
              </li>
              <li>
                <strong>UTN — FRBA</strong>
                <span>
                  {tr(locale, [
                    "Ingeniería en Sistemas de Información · En curso",
                    "Information Systems Engineering · In progress",
                  ])}
                </span>
              </li>
            </ol>
            <Socials locale={locale} />
          </section>
        </>
      )}
      {(dev || ["quality-assurance", "about", "contact"].includes(section)) && (
        <Contact locale={locale} />
      )}
    </article>
  );
}
