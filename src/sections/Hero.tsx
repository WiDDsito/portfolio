import { lazy, Suspense } from "react";
import * as m from "motion/react-m";
import MagneticAction from "@/components/MagneticAction";
import BlurText from "@/components/reactbits/BlurText";
import VisualFallback from "@/components/VisualFallback";
import useMediaQuery from "@/hooks/useMediaQuery";

const DotGrid = lazy(() => import("@/components/reactbits/DotGrid"));
const title = "Diseño y desarrollo web interactivo.";

export default function Hero() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-visual" aria-hidden="true">
        {!reducedMotion && (
          <VisualFallback>
            <Suspense>
              <DotGrid dotSize={4} gap={21} baseColor="#55456f" activeColor="#b4a3ff"
                proximity={130} intro={false} fade={0.08} dpr={1.25} />
            </Suspense>
          </VisualFallback>
        )}
      </div>
      <div className="shell hero-body">
        <div className="hero-copy">
          <h1 id="hero-title" aria-label={title}>
            {reducedMotion ? title : <BlurText text={title} animateBy="words" trigger="load" delay={90} blur={7} distance={15} />}
          </h1>
          <m.p initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.35 }}>
            Leandro Contreras <span aria-hidden="true">/</span> Ingeniero de software en Lima, Perú.
          </m.p>
          <m.div className="action-row" initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.48 }}>
            <MagneticAction padding={36}>
              <a className="button button-primary" href="#proyectos">Ver proyectos <span aria-hidden="true">↓</span></a>
            </MagneticAction>
            <a className="button button-outline" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
          </m.div>
        </div>
      </div>
    </section>
  );
}
