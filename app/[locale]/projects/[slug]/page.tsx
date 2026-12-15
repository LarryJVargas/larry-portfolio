import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/project-visual";
import { AssetLink } from "@/components/shared";
import { isLocale, labels, projects, tr } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }

export default async function CaseStudy({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!isLocale(locale) || !project) notFound();

  return <article className="inner detail">
    <Link className="text-link" href={`/${locale}/projects`}>← {tr(locale, labels.work)}</Link>
    <p className="eyebrow green">{project.category} · {tr(locale, project.status)}</p>
    <h1>{project.title}</h1>
    <p className="intro">{tr(locale, project.summary)}</p>
    <div className="asset-row">
      {project.demo && <AssetLink locale={locale} href={project.demo} title={tr(locale, ["Ver demo", "Live demo"])} />}
      {project.listing && <AssetLink locale={locale} href={project.listing} title={tr(locale, ["Ver en Agensi", "View on Agensi"])} />}
      {project.related && <AssetLink locale={locale} href={project.related.url} title={tr(locale, project.related.title)} />}
      {project.release && <AssetLink locale={locale} href={project.release.url} title={`GitHub Release ${project.release.version}`} />}
      {project.source && <AssetLink locale={locale} href={project.source} title={tr(locale, ["Código fuente", "Source code"])} />}
    </div>
    {(project.screenshot || project.slug !== "notes-app") && <ProjectVisual locale={locale} project={project} />}
    {project.slug === "notes-app" && <section className="tile">
      <h2>{tr(locale, ["Flujo de uso", "User workflow"])}</h2>
      <ol className="timeline">
        <li><strong>{tr(locale, ["Crear una nota", "Create a note"])}</strong><span>{tr(locale, ["El formulario envía los datos a la API, que los valida y guarda.", "The form submits the data to the API for validation and storage."])}</span></li>
        <li><strong>{tr(locale, ["Editar y filtrar", "Edit and filter"])}</strong><span>{tr(locale, ["La interfaz permite actualizar una nota y acotar el listado.", "The interface lets users update a note and narrow the list."])}</span></li>
        <li><strong>{tr(locale, ["Comprobar persistencia", "Check persistence"])}</strong><span>{tr(locale, ["Al recargar, el cliente consulta de nuevo las notas guardadas.", "After reload, the client fetches the saved notes again."])}</span></li>
      </ol>
      {project.recording ? <video controls preload="metadata" style={{ width: "100%" }} src={project.recording.src} aria-label={tr(locale, ["Grabación de Notes App", "Notes App recording"])}>
        <track kind="captions" src={project.recording.captions} srcLang="es" label="Español" default />
      </video> : null}
      <p className="muted">{tr(locale, ["Captura de una ejecución local con datos de prueba.", "Screenshot from a local run with test data."])}</p>
    </section>}
    <section className="tile"><h2>{tr(locale, ["Mi contribución", "My contribution"])}</h2><p>{tr(locale, project.contribution)}</p></section>
    <section className="tile">
      <h2>{tr(locale, ["Arquitectura", "Architecture"])}</h2><p>{tr(locale, project.architecture)}</p>
      <ul className="tags">{project.stack.map(skill => <li key={skill}>{skill}</li>)}</ul>
    </section>
  </article>;
}
