import { useEffect, useRef } from "react";
import type { ProjectItem } from "@/data/portfolio";

export default function ProjectModal({ project, onClose }: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (project && element && !element.open) element.showModal();
  }, [project]);

  return (
    <dialog ref={dialog} className="project-modal" aria-labelledby="project-modal-title"
      onClose={onClose} onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
      }}>
      {project && (
        <div>
          <img className="modal-cover" src={project.image} alt={`Vista previa de ${project.title}`} />
          <div className="modal-body">
            <button type="button" className="modal-close" aria-label="Cerrar detalles"
              autoFocus onClick={() => dialog.current?.close()}><span aria-hidden="true">×</span></button>
            <p className="quiet">{[project.category, project.year].filter(Boolean).join(" · ")}</p>
            <h2 id="project-modal-title">{project.title}</h2>
            <p>{project.summary}</p>
            <dl>
              {project.role && <div><dt>Rol</dt><dd>{project.role}</dd></div>}
              {project.stack.length > 0 && <div><dt>Tecnologías</dt><dd>{project.stack.join(" · ")}</dd></div>}
            </dl>
            <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">
              Visitar sitio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
