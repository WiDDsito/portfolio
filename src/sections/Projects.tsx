import { useState } from "react";
import AccordionGallery from "@/components/reactbits/AccordionGallery";
import ProjectModal from "@/components/ProjectModal";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { projects, type ProjectItem } from "@/data/portfolio";

function projectFromLocation() {
  const match = window.location.pathname.match(/^\/proyectos\/([^/]+)\/?$/);
  return match ? projects.find(project => project.id === match[1]) ?? null : null;
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(projectFromLocation);

  function closeProject() {
    setSelected(null);
    if (!projectFromLocation()) return;
    window.history.replaceState(null, "", "/#proyectos");
    document.getElementById("proyectos")?.focus();
  }

  return (
    <section className="section shell-wide" id="proyectos" tabIndex={-1} aria-labelledby="projects-title">
      <div className="section-heading">
        <SectionTitle id="projects-title" text="Proyectos" animateBy="letters" />
      </div>
      <Reveal delay={0.1}>
        <AccordionGallery projects={projects} onSelect={setSelected} />
      </Reveal>
      <ProjectModal project={selected} onClose={closeProject} />
    </section>
  );
}
