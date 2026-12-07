import { useState } from "react";
import { contact } from "@/data/portfolio";

export default function Contact() {
  const [value, setValue] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const reply = value.trim();
  const body = encodeURIComponent("Hola, Leandro. Me gustaría conversar sobre un proyecto."
    + (reply ? "\n\nPuedes responderme en: " + reply : ""));

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus("Correo copiado");
    } catch {
      setCopyStatus("Selecciona la dirección para copiarla.");
    }
  }

  return (
    <section id="contacto" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="availability">Disponible para proyectos · Lima, Perú</p>
        <div className="section-heading">
          <h2 id="contact-title">Hablemos<span>.</span></h2>
          <p>¿Qué idea tienes en mente?</p>
        </div>
        <div className="action-row">
          <button type="button" className="button button-outline" onClick={copyEmail}>
            Copiar correo <span aria-hidden="true">⧉</span>
          </button>
          <a className="footer-email" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <p className="copy-status" role="status">{copyStatus}</p>
      </div>
      <div className="contact-panel">
        <label htmlFor="reply-contact">Tu correo o número de WhatsApp</label>
        <input id="reply-contact" type="text" placeholder="nombre@ejemplo.com" maxLength={120}
          value={value} onChange={event => setValue(event.target.value)} aria-describedby="contact-hint" />
        <p id="contact-hint">Opcional. Se añade al mensaje que abras.</p>
        <div className="action-row">
          <a className="button button-primary" href={`${contact.whatsapp}?text=${body}`}>Abrir WhatsApp</a>
          <a className="button button-outline" href={`mailto:${contact.email}?subject=Consulta%20sobre%20un%20proyecto&body=${body}`}>Abrir correo</a>
        </div>
      </div>
    </section>
  );
}
