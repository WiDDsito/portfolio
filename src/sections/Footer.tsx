import { lazy, Suspense } from "react";
import Reveal from "@/components/Reveal";
import VisualFallback from "@/components/VisualFallback";
import { contact, navigation } from "@/data/portfolio";
import useInView from "@/hooks/useInView";
import useMediaQuery from "@/hooks/useMediaQuery";
import Contact from "@/sections/Contact";

const SideRays = lazy(() => import("@/components/reactbits/SideRays"));

export default function Footer() {
  const { ref, entered, visible } = useInView("200px 0px");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-visual" aria-hidden="true">
        {entered && visible && (
          <VisualFallback>
            <Suspense>
              <SideRays rayColor1="#b4a3ff" rayColor2="#defb8c" origin="top-right" intro={false}
                followMouse={!reducedMotion} speed={reducedMotion ? 0 : 0.35} maxDevicePixelRatio={1.5} />
            </Suspense>
          </VisualFallback>
        )}
      </div>
      <div className="shell-wide footer-content">
        <Contact />
        <Reveal className="footer-links" delay={0.12}>
          <nav aria-labelledby="footer-nav-title">
            <h3 id="footer-nav-title">Navegación</h3>
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div>
            <h3>Enlaces</h3>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          </div>
          <div>
            <h3>Tecnologías</h3>
            <p>React · TypeScript · Three.js · Tailwind</p>
          </div>
        </Reveal>
        <div className="footer-meta">
          <small>© {new Date().getFullYear()} Leandro Contreras</small>
          <a href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
