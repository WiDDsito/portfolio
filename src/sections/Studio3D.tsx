import { lazy, Suspense, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import VisualFallback from "@/components/VisualFallback";
import { projects } from "@/data/portfolio";
import useInView from "@/hooks/useInView";
import useMediaQuery from "@/hooks/useMediaQuery";

const DeskScene = lazy(() => import("@/components/three/DeskScene"));

export default function Studio3D() {
  const { ref, entered, visible } = useInView("0px", 0.12);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [lamp, setLamp] = useState(true);
  const project = projects[index];
  const nextProject = () => setIndex(current => (current + 1) % projects.length);
  const toggleLamp = () => setLamp(on => !on);
  const preview = (
    <div className="studio-preview" data-light={lamp ? "on" : "off"}>
      <img src={project.image} alt={`Vista previa de ${project.title}`} loading="lazy" />
    </div>
  );

  return (
    <section className="section shell-wide" id="experiencia" ref={ref} tabIndex={-1} aria-labelledby="studio-title">
      <div className="section-heading studio-heading">
        <SectionTitle id="studio-title" text="Estudio en 3D" />
        <p>{reducedMotion
          ? "Recorre los proyectos con el control del monitor."
          : "Explora el escritorio. Toca el monitor para cambiar de proyecto y la lámpara para ajustar la luz."}</p>
      </div>
      <Reveal delay={0.1}>
        <div className="studio-panel">
          <div className="studio-viewport">
            {entered && !reducedMotion ? (
              <VisualFallback fallback={preview}>
                <Suspense fallback={preview}>
                  <m.div className="studio-scene" initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
                    <DeskScene active={visible} project={project} lamp={lamp}
                      nextProject={nextProject} toggleLamp={toggleLamp} fallback={preview} />
                  </m.div>
                </Suspense>
              </VisualFallback>
            ) : preview}
          </div>
          <div className="studio-controls" role="group" aria-label="Controles del estudio">
            <div className="studio-current">
              <span>En pantalla</span>
              <span className="sr-only" aria-live="polite">{project.title}</span>
              {reducedMotion ? <strong aria-hidden="true">{project.title}</strong> : (
                <AnimatePresence initial={false} mode="wait">
                  <m.strong key={project.id} aria-hidden="true" initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}>
                    {project.title}
                  </m.strong>
                </AnimatePresence>
              )}
            </div>
            <div className="action-row">
              <button className="button button-outline" type="button" onClick={nextProject}>Cambiar proyecto</button>
              <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">
                Visitar <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
