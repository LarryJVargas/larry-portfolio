import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { assets, labels, tr, type Locale } from "@/lib/content";

export function RouteLink({
  href,
  children,
  className = "text-link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={className} href={href}>
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}

export function AssetLink({
  href,
  title,
  locale,
  icon,
  download,
}: {
  href?: string;
  title: string;
  locale: Locale;
  icon?: React.ReactNode;
  download?: boolean;
}) {
  return href ? (
    <a className="asset" href={href} download={download || undefined}>
      {icon}
      {title}
    </a>
  ) : (
    <span className="asset unavailable">
      {icon}
      <span>
        {title}
        <small>{tr(locale, labels.pending)}</small>
      </span>
    </span>
  );
}

export function Socials({ locale }: { locale: Locale }) {
  return (
    <div className="asset-row">
      <AssetLink
        locale={locale}
        href={assets.github}
        title="GitHub"
        icon={<Github size={16} aria-hidden="true" />}
      />
      <AssetLink
        locale={locale}
        href={assets.linkedin}
        title="LinkedIn"
        icon={<Linkedin size={16} aria-hidden="true" />}
      />
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  return (
    <section className="tile contact" id="contact">
      <div>
        <p className="eyebrow green">{tr(locale, labels.contact)}</p>
        <h2>{tr(locale, ["Hablemos", "Get in touch"])}</h2>
        <p className="muted">
          {tr(locale, [
            "Abierto a oportunidades en desarrollo Full Stack y QA, y a proyectos freelance de desarrollo web, APIs y pruebas funcionales.",
            "Open to Full Stack and QA roles, as well as freelance projects in web development, API development, and functional testing.",
          ])}
        </p>
      </div>
      <div className="asset-row">
        <AssetLink
          locale={locale}
          title={tr(locale, ["CV Desarrollo", "Developer CV"])}
          href={assets.developerCv[locale]}
          icon={<Download size={16} aria-hidden="true" />}
          download
        />
        <AssetLink
          locale={locale}
          title="CV Quality Assurance"
          href={assets.qaCv[locale]}
          icon={<Download size={16} aria-hidden="true" />}
          download
        />
        <AssetLink
          locale={locale}
          title={tr(locale, ["Escribirme", "Email me"])}
          href={assets.email ? `mailto:${assets.email}` : undefined}
          icon={<Mail size={16} aria-hidden="true" />}
        />
        <AssetLink
          locale={locale}
          href={assets.github}
          title="GitHub"
          icon={<Github size={16} aria-hidden="true" />}
        />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 Larry Vargas</span>
      <span>Next.js · TypeScript</span>
    </footer>
  );
}
