import type { ReactNode } from "react";
import * as m from "motion/react-m";
import useMediaQuery from "@/hooks/useMediaQuery";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export default function Reveal({ children, delay = 0, y = 20, className }: RevealProps) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <m.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      animate={reduced ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={reduced ? { duration: 0 } : { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
