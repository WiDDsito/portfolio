import { useEffect, useRef, useState } from "react";
import { LazyMotion, domMax } from "motion/react";
import * as m from "motion/react-m";
import { navigation } from "@/data/portfolio";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const desktop = useMediaQuery("(min-width: 48rem)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    if (desktop) dialog.current?.close();
  }, [desktop]);

  useEffect(() => {
    const ids = ["inicio", ...navigation.map(({ id }) => id)];
    const sections = ids.flatMap(id => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const update = () => {
      const line = window.innerHeight * 0.3;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= line);
      setActive(current?.id ?? "inicio");
    };
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      const bottom = Math.round(window.innerHeight * 0.7);
      observer = new IntersectionObserver(update, { rootMargin: `0px 0px -${bottom}px` });
      sections.forEach(section => observer.observe(section));
      update();
    };
    window.addEventListener("resize", observeSections);
    window.addEventListener("hashchange", update);
    observeSections();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (dialog.current?.open) {
      dialog.current.close();
      document.getElementById(id)?.focus({ preventScroll: true });
    }
    setActive(id);
  }

  function renderLinks(showIndicator: boolean) {
    return navigation.map(({ id, label }) => (
      <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
        onClick={event => navigate(event, id)}>
        {label}
        {showIndicator && active === id && (reduced
          ? <span className="nav-active-pill" aria-hidden="true" />
          : <m.span className="nav-active-pill" aria-hidden="true" layoutId="nav-active-pill"
              transition={{ layout: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } }} />
        )}
      </a>
    ));
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="shell header-row">
        <a className="brand" href="#inicio" aria-current={active === "inicio" ? "location" : undefined}
          onClick={event => navigate(event, "inicio")}>WiDDsito<span>.</span></a>
        <LazyMotion features={domMax} strict>
          <m.nav className="desktop-nav" aria-label="Navegación principal" layoutRoot>
            {renderLinks(true)}
          </m.nav>
        </LazyMotion>
        <button className="menu-trigger" type="button" aria-haspopup="dialog" aria-controls="menu-movil"
          onClick={() => dialog.current?.showModal()}>Menú <span aria-hidden="true">☰</span></button>
      </div>
      <dialog className="mobile-menu" id="menu-movil" ref={dialog} aria-labelledby="menu-title">
        <div className="mobile-menu-top">
          <h2 className="brand" id="menu-title">WiDDsito<span>.</span></h2>
          <button className="button button-outline" type="button" autoFocus
            onClick={() => dialog.current?.close()}>Cerrar <span aria-hidden="true">×</span></button>
        </div>
        <nav aria-label="Navegación móvil">{renderLinks(false)}</nav>
      </dialog>
    </header>
  );
}
