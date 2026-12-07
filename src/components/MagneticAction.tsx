import type { ReactNode } from "react";
import Magnet from "@/components/reactbits/Magnet";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function MagneticAction({ children, padding }: { children: ReactNode; padding: number }) {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

  return enabled
    ? <Magnet padding={padding} magnetStrength={3} wrapperClassName="magnetic-action">{children}</Magnet>
    : children;
}
