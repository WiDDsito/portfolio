/* Adapted from React Bits AccordionGallery by David Haz. See LICENSE.md. */

import { useRef, useState, type KeyboardEvent } from "react";
import type { ProjectItem } from "@/data/portfolio";

export default function AccordionGallery({ projects, onSelect }: {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}) {
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const expandRatio = 0.46;
  const expandedGrow = Math.max(1, expandRatio * (projects.length - 1) / (1 - expandRatio));

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const next = (index + step + projects.length) % projects.length;
    panelRefs.current[next]?.focus();
  }

  return (
    <div className="gallery-panels">
      {projects.map((project, index) => (
        <button type="button" key={project.id} aria-haspopup="dialog"
          aria-label={`Ver detalles de ${project.title}`} data-active={index === active}
          ref={element => { panelRefs.current[index] = element; }}
          className="gallery-panel relative isolate min-w-0 flex-[1_1_0] overflow-hidden rounded-xl"
          style={{ flexGrow: index === active ? expandedGrow : 1 }}
          onPointerEnter={event => { if (event.pointerType === "mouse") setActive(index); }}
          onFocus={() => setActive(index)}
          onKeyDown={event => moveFocus(event, index)} onClick={() => onSelect(project)}>
          <img className="gallery-image absolute inset-0 h-full w-full object-cover object-top" src={project.image}
            alt="" draggable={false} loading="lazy" decoding="async" />
          <span className="gallery-caption" aria-hidden="true">
            <span>
              <small>{project.category}</small>
              <strong>{project.title}</strong>
            </span>
            <span className="gallery-icon">↗</span>
          </span>
        </button>
      ))}
    </div>
  );
}
