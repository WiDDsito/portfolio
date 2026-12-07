export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  role?: string;
  stack: string[];
  image: string;
  url: string;
}

export const projects: ProjectItem[] = [
  {
    id: "masivahome",
    title: "MasivaHome",
    category: "Comercio electrónico",
    year: "",
    summary: "Una tienda en línea para explorar muebles y productos para el hogar.",
    role: "Diseño y desarrollo web",
    stack: ["WordPress", "WooCommerce"],
    image: "/media/masivahome.webp",
    url: "https://masivahome.com",
  },
  {
    id: "alexurresty",
    title: "alexurresty.com",
    category: "Producción audiovisual",
    year: "",
    summary: "Sitio para presentar el trabajo de Alex Urresty en producción audiovisual y video corporativo en Lima.",
    role: "Diseño y desarrollo web",
    stack: ["Next.js"],
    image: "/media/alexurresty.webp",
    url: "https://alexurresty.com",
  },
  {
    id: "takrico",
    title: "Ta K Rico",
    category: "Carta digital",
    year: "",
    summary: "Carta de Ta K Rico para consultar los platos, hacer pedidos para recoger o preguntar por el delivery en el Callao.",
    stack: ["React"],
    image: "/media/takrico.webp",
    url: "https://takrico.pages.dev",
  },
  {
    id: "electrolink",
    title: "ElectroLink",
    category: "Monitoreo eléctrico IoT",
    year: "",
    summary: "Página de ElectroLink, un sistema de monitoreo eléctrico en tiempo real para cocinas de cadenas de comida rápida.",
    stack: ["Astro"],
    image: "/media/electrolink.webp",
    url: "https://project-landing-page-five-dusky.vercel.app",
  },
];

export const specialties = [
  { title: "Web", description: "JavaScript · TypeScript · React · Three.js", icon: "/media/focus-0.svg" },
  { title: "Móvil", description: "Flutter", icon: "/media/focus-1.svg" },
  { title: "UX/UI", description: "Diseño de interfaces accesibles centradas en las personas", icon: "/media/focus-2.svg" },
  { title: "IA", description: "Orquestación de flujos y agentes con Claude Code, Codex y opencode", icon: "/media/focus-3.svg" },
];

export const contact = {
  email: "leandro25.cl@gmail.com",
  whatsapp: "https://wa.me/51914336382",
  github: "https://github.com/WiDDsito/WiDDsito",
};

export const navigation = [
  { id: "proyectos", label: "Proyectos" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "contacto", label: "Contacto" },
];
