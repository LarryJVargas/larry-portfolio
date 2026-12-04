import {
  ArrowUpRight,
  AudioLines,
  Code2,
  FlaskConical,
  MapPin,
  UserRound,
} from "lucide-react";
import { notFound } from "next/navigation";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siSupabase,
  siPython,
  siFastapi,
  siPostgresql,
} from "simple-icons";
import { ProjectCarousel } from "@/components/carousel";
import { Contact, RouteLink, Socials } from "@/components/shared";
import { assets, isLocale, labels, profile, tr } from "@/lib/content";

const stack = [
  { label: "React", icon: siReact, tint: "#61dafb" },
  { label: "Next.js", icon: siNextdotjs, tint: "#f3f3f3" },
  { label: "TypeScript", icon: siTypescript, tint: "#73afff" },
  { label: "Supabase", icon: siSupabase, tint: "#65e6a9" },
  { label: "Python", icon: siPython, tint: "#fbd268" },
  { label: "FastAPI", icon: siFastapi, tint: "#65d9c6" },
  { label: "Java", icon: null, tint: "#ff9777" },
  { label: "SQL", icon: siPostgresql, tint: "#84b4ed" },
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const root = `/${locale}`;
  return (
    <div className="bento">
      <section className="tile identity" aria-labelledby="identity-title">
        <div className="hero-grid" aria-hidden="true" />
        <span className="eyebrow hero-kicker">
          {tr(locale, ["Ingeniería de software", "Software engineering"])}
        </span>
        <div className="hero-content">
          <h1 id="identity-title">
            <span>LARRY</span>{" "}
            <span>
              VARGAS<span className="identity-dot">.</span>
            </span>
          </h1>
          <p className="mantra">Build. Test. Improve.</p>
          <p className="identity-role">
            {tr(locale, [
              "Desarrollo aplicaciones web y APIs. Pruebo que funcionen como deben.",
              "I build web apps and APIs. I test that they work as intended.",
            ])}
          </p>
        </div>
        <div className="hero-links">
          <RouteLink href={`${root}/development`} className="hero-button dev">
            <Code2 size={16} aria-hidden="true" /> Full Stack Developer
          </RouteLink>
          <RouteLink
            href={`${root}/quality-assurance`}
            className="hero-button qa"
          >
            <FlaskConical size={16} aria-hidden="true" />{" "}
            {tr(locale, ["Analista QA", "QA Analyst"])}
          </RouteLink>
        </div>
      </section>
      <ProjectCarousel locale={locale} />
      <section className="tile about" id="about">
        <h2>{tr(locale, labels.about)}</h2>
        <p className="body-copy">{tr(locale, profile.about)}</p>
        <p className="muted">{tr(locale, profile.focus)}</p>
        <RouteLink href={`${root}/about`}>
          {tr(locale, ["Mi trayectoria", "My journey"])}
        </RouteLink>
      </section>
      <section className="tile profile" aria-labelledby="profile-title">
        <div className="profile-head">
          <div className="avatar">
            {assets.photo ? (
              <img src={assets.photo} alt="Larry Vargas" />
            ) : (
              <UserRound size={23} aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 id="profile-title">{tr(locale, ["Perfil", "Profile"])}</h2>
            {!assets.photo && (
              <p className="muted fine">{tr(locale, labels.photo)}</p>
            )}
          </div>
        </div>
        <div className="location">
          <MapPin size={15} aria-hidden="true" /> Buenos Aires, AR
        </div>
        <p className="availability">
          <span aria-hidden="true" />
          {tr(locale, [
            "Disponible para empleo y proyectos freelance",
            "Open to job opportunities and freelance projects",
          ])}
        </p>
        <Socials locale={locale} />
      </section>
      <section className="tile stack">
        <h2>Core Stack</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.label}>
              <span className="stack-icon" style={{ color: item.tint }}>
                {item.icon ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={item.icon.path} />
                  </svg>
                ) : (
                  <Code2 size={21} aria-hidden="true" />
                )}
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </section>
      <section className="tile journey">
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
            <strong>
              {tr(locale, [
                "Ingeniería en Sistemas de Información",
                "Information Systems Engineering",
              ])}
            </strong>
            <span>UTN — FRBA · {tr(locale, ["En curso", "In progress"])}</span>
          </li>
        </ol>
      </section>
      <section className="tile lab">
        <FlaskConical className="green" size={24} aria-hidden="true" />
        <h2>QA Lab</h2>
        <p className="muted">
          {tr(locale, [
            "Cómo diseño pruebas funcionales, valido APIs y reviso flujos en móvil.",
            "How I design functional tests, validate APIs, and review mobile flows.",
          ])}
        </p>
        <RouteLink href={`${root}/quality-assurance`}>
          {tr(locale, ["Ver el QA Lab", "View the QA Lab"])}
        </RouteLink>
      </section>
      <section className="tile exploring">
        <AudioLines className="blue-text" size={23} aria-hidden="true" />
        <h2>{tr(locale, labels.exploring)}</h2>
        <ul className="tags">
          <li>
            {tr(locale, [
              "Pruebas de navegador con Playwright",
              "Browser testing with Playwright",
            ])}
          </li>
          <li>
            {tr(locale, [
              "IA con reglas de respaldo",
              "AI with rule-based fallback",
            ])}
          </li>
          <li>{tr(locale, ["Diseño de APIs REST", "REST API design"])}</li>
        </ul>
      </section>
      <section className="tile mindset">
        <ArrowUpRight size={23} className="green" aria-hidden="true" />
        <h2>Engineering Mindset</h2>
        <blockquote>
          {tr(locale, [
            "El buen software se construye, se prueba, se comprende y se mejora continuamente.",
            "Good software is not only built. It is tested, understood and continuously improved.",
          ])}
        </blockquote>
      </section>
      <Contact locale={locale} />
    </div>
  );
}
