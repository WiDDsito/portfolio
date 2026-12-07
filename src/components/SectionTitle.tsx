import BlurText from "@/components/reactbits/BlurText";
import useMediaQuery from "@/hooks/useMediaQuery";

const entryStart = { opacity: 0, y: 12 };
const entryEnd = [{ opacity: 1, y: 0 }];

export default function SectionTitle({ id, text, animateBy = "words" }: {
  id: string;
  text: string;
  animateBy?: "words" | "letters";
}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const title = `${text}.`;

  return (
    <h2 id={id} aria-label={title}>
      {reduced ? <>{text}<span className="heading-dot">.</span></> : (
        <BlurText text={title} trigger="view" animateBy={animateBy} threshold={0.18}
          delay={45} animationFrom={entryStart} animationTo={entryEnd}
          easing={[0.16, 1, 0.3, 1]} stepDuration={0.45} accentPeriod />
      )}
    </h2>
  );
}
