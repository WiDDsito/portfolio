import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Studio3D from "@/sections/Studio3D";
import Footer from "@/sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Studio3D />
      </main>
      <Footer />
    </>
  );
}
