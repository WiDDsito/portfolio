import { lazy, Suspense, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import VisualFallback from "@/components/VisualFallback";
import { specialties } from "@/data/portfolio";
import useInView from "@/hooks/useInView";
import useMediaQuery from "@/hooks/useMediaQuery";

const Lanyard = lazy(() => import("@/components/reactbits/Lanyard"));

function Credential() {
  return (
    <figure className="static-id">
      <img src="/media/leandro.webp" alt="Retrato de Leandro Contreras" width={843} height={1500} loading="lazy" />
      <figcaption>
        <strong>Leandro Contreras</strong>
        <span>@WiDDsito</span>
      </figcaption>
    </figure>
  );
}

export default function About() {
  const { ref, entered } = useInView();
  const [unavailable, setUnavailable] = useState(false);
  const interactive = useMediaQuery("(min-width: 48rem) and (prefers-reduced-motion: no-preference)");

  return (
    <section className="section about" id="sobre-mi" ref={ref} tabIndex={-1} aria-labelledby="about-title">
      <div className="shell about-grid">
        <div>
          <div className="section-heading">
            <SectionTitle id="about-title" text="Sobre mí" />
            <Reveal delay={0.08}>
              <p className="about-lead">Diseño y desarrollo interfaces web y móviles. Trabajo con animación, 3D y flujos asistidos por IA para crear experiencias interactivas.</p>
            </Reveal>
          </div>
          <div className="specialties">
            {specialties.map(({ title, description, icon }, index) => (
              <Reveal delay={index * 0.08} key={title}>
                <SpotlightCard className="specialty" style={{ backgroundColor: "var(--color-panel)" }} spotlightColor="rgba(180, 163, 255, 0.18)">
                  <img src={icon} alt="" width={29} height={29} loading="lazy" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.15}>
          <div className="credential">
            {interactive && entered && !unavailable ? (
              <VisualFallback fallback={<Credential />}>
                <Suspense fallback={<Credential />}>
                  <Lanyard frontImage="/media/credential.webp" cardColor="#101019" strapColor="#b4a3ff"
                    finish="matte" imageFit="contain" intro={false} size={0.57} strapLength={0.32} breeze={0.15}
                    onUnavailable={() => setUnavailable(true)} />
                  <p className="lanyard-profile">Leandro Contreras · @WiDDsito</p>
                </Suspense>
              </VisualFallback>
            ) : <Credential />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
