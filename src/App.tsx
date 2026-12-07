import { LazyMotion, MotionConfig, domAnimation, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import Header from "@/components/Header";
import ClickSpark from "@/components/reactbits/ClickSpark";
import useMediaQuery from "@/hooks/useMediaQuery";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Studio3D from "@/sections/Studio3D";
import Footer from "@/sections/Footer";

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return <m.div className="reading-progress" aria-hidden="true" style={{ scaleX }} />;
}

export default function App() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {!reduced && <ReadingProgress />}
        <Header />
        <ClickSpark className="content-sparks" disabled={reduced} sparkColor="#defb8c"
          sparkSize={8} sparkRadius={16} sparkCount={6} duration={350}>
          <main id="contenido" tabIndex={-1}>
            <Hero />
            <Projects />
            <About />
            <Studio3D />
          </main>
        </ClickSpark>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  );
}
