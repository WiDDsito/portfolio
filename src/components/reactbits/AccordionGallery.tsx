/* Adapted from React Bits AccordionGallery by David Haz. See LICENSE.md. */

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import type { ProjectItem } from "@/data/portfolio";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function AccordionGallery({ projects, onSelect }: {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}) {
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLImageElement | null)[]>([]);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const horizontal = useMediaQuery("(min-width: 56rem)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const expandRatio = 0.46;
    const grow = Math.max(1, expandRatio * (projects.length - 1) / (1 - expandRatio));
    const duration = reduced ? 0 : 0.55;
    const animation = gsap.timeline({ defaults: { duration, ease: "power3.out", overwrite: "auto" } });
    timeline.current = animation;

    panelRefs.current.forEach((panel, index) => {
      const image = mediaRefs.current[index];
      const expanded = index === active;
      const direction = Math.sign(active - index);
      if (panel) animation.to(panel, { flexGrow: expanded && horizontal ? grow : 1 }, 0);
      if (image) animation.to(image, {
        scale: expanded || !horizontal ? 1 : 1.08,
        xPercent: expanded || !horizontal ? 0 : direction * 2,
      }, 0);
    });

    return () => { timeline.current?.kill(); };
  }, [active, horizontal, projects.length, reduced]);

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
          onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}
          onKeyDown={event => moveFocus(event, index)} onClick={() => onSelect(project)}>
          <img ref={image => { mediaRefs.current[index] = image; }}
            className="absolute inset-0 h-full w-full object-cover object-top" src={project.image}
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
