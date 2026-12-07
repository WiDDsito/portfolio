import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import MagneticAction from "@/components/MagneticAction";
import SectionTitle from "@/components/SectionTitle";
import { contact } from "@/data/portfolio";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Contact() {
  const [value, setValue] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const reply = value.trim();
  const body = encodeURIComponent("Hola, Leandro. Me gustaría conversar sobre un proyecto."
    + (reply ? "\n\nPuedes responderme en: " + reply : ""));
  const copyStatus = copied ? "Correo copiado" : copyError ? "Selecciona la dirección para copiarla." : "";

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      window.clearTimeout(copyTimer.current);
      setCopyError(false);
      setCopied(true);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.clearTimeout(copyTimer.current);
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <section id="contacto" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="availability">Disponible para proyectos · Lima, Perú</p>
        <div className="section-heading">
          <SectionTitle id="contact-title" text="Hablemos" />
          <p>¿Qué idea tienes en mente?</p>
        </div>
        <div className="action-row">
          <button type="button" className="button button-outline" onClick={copyEmail}>
            {copied ? "¡Correo copiado!" : "Copiar correo"} <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
          </button>
          <a className="footer-email" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <p className="copy-status" role="status">
          <AnimatePresence initial={false}>
            {copyStatus && (
              <m.span key={copyStatus} initial={reduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: reduced ? 0 : 0.18 }}>
                {copyStatus}
              </m.span>
            )}
          </AnimatePresence>
        </p>
      </div>
      <div className="contact-panel">
        <label htmlFor="reply-contact">Tu correo o número de WhatsApp</label>
        <input id="reply-contact" type="text" placeholder="nombre@ejemplo.com" maxLength={120}
          value={value} onChange={event => setValue(event.target.value)} aria-describedby="contact-hint" />
        <p id="contact-hint">Opcional. Se añade al mensaje que abras.</p>
        <div className="action-row">
          <MagneticAction padding={32}>
            <a className="button button-primary" href={`${contact.whatsapp}?text=${body}`}>Abrir WhatsApp</a>
          </MagneticAction>
          <a className="button button-outline" href={`mailto:${contact.email}?subject=Consulta%20sobre%20un%20proyecto&body=${body}`}>Abrir correo</a>
        </div>
      </div>
    </section>
  );
}
