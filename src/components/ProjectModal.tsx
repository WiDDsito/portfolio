import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import useMediaQuery from "@/hooks/useMediaQuery";
import type { ProjectItem } from "@/data/portfolio";

const hidden = { opacity: 0, scale: 0.96, y: 12 };
const shown = { opacity: 1, scale: 1, y: 0 };

export default function ProjectModal({ project, onClose }: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const transition = { duration: reduced ? 0 : 0.24 };

  useEffect(() => {
    const element = dialog.current;
    if (project && element && !element.open) element.showModal();
  }, [project]);

  function requestClose() {
    if (reduced) dialog.current?.close();
    else setClosing(true);
  }

  return (
    <dialog ref={dialog} className="project-modal" aria-labelledby="project-modal-title"
      onClose={() => {
        setClosing(false);
        onClose();
      }}
      onCancel={event => {
        event.preventDefault();
        requestClose();
      }}>
      <AnimatePresence onExitComplete={() => {
        if (closing) dialog.current?.close();
      }}>
        {project && !closing && (
          <div className="project-modal-stage" key={project.id}>
            <m.div className="project-modal-backdrop" aria-hidden="true" onClick={requestClose}
              initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}
              exit={{ opacity: 0 }} transition={transition} />
            <m.div className="project-modal-surface" initial={reduced ? false : hidden} animate={shown}
              exit={reduced ? shown : hidden} transition={transition}>
              <img className="modal-cover" src={project.image} alt={`Vista previa de ${project.title}`} />
              <div className="modal-body">
                <button type="button" className="modal-close" aria-label="Cerrar detalles"
                  autoFocus onClick={requestClose}><span aria-hidden="true">×</span></button>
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
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
