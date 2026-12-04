import { ImageIcon } from "lucide-react";
import { labels, tr, type Locale, type projects } from "@/lib/content";

export function ProjectVisual({ project, locale }: { project: (typeof projects)[number]; locale: Locale }) {
  return (
    <div className={`project-visual ${project.color}`}>
      {project.screenshot ? <img src={project.screenshot} alt={project.screenshotAlt ? tr(locale, project.screenshotAlt) : project.title} /> : <>
        <span className="project-mark" aria-hidden="true">{project.mark}</span>
        <span className="visual-note"><ImageIcon size={13} aria-hidden="true" />{tr(locale, labels.screenshot)}</span>
      </>}
    </div>
  );
}
