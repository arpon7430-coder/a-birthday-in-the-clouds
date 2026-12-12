import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { playWhoosh, playBirthdayMelody } from "./sounds";
import sky from "@/assets/images/sky.jpg";
import cloud1 from "@/assets/images/cloud1.png";
import cloud2 from "@/assets/images/cloud2.png";
import photo from "@/assets/images/photo1.jpg";

type CloudCfg = { src: string; top: string; left: string; w: string; dx: number; dy: number; s: number; blur?: number };

const CLOUDS: CloudCfg[] = [
  { src: cloud1, top: "-8%", left: "-25%", w: "85vw", dx: -70, dy: -20, s: 1.5 },
  { src: cloud2, top: "5%", left: "45%", w: "70vw", dx: 70, dy: -25, s: 1.6 },
  { src: cloud1, top: "35%", left: "-35%", w: "95vw", dx: -80, dy: 10, s: 1.7 },
  { src: cloud2, top: "40%", left: "30%", w: "90vw", dx: 75, dy: 15, s: 1.8 },
  { src: cloud1, top: "60%", left: "-10%", w: "120vw", dx: 10, dy: 60, s: 1.9 },
  { src: cloud2, top: "20%", left: "10%", w: "80vw", dx: -10, dy: -60, s: 2.2, blur: 2 },
];

function Cloud({ c, p }: { c: CloudCfg; p: ReturnType<typeof useSpring> }) {
  const x = useTransform(p, [0, 0.55], ["0vw", `${c.dx}vw`]);
  const y = useTransform(p, [0, 0.55], ["0vh", `${c.dy}vh`]);
  const scale = useTransform(p, [0, 0.55], [1, c.s]);
  const opacity = useTransform(p, [0, 0.35, 0.55], [1, 0.85, 0]);
  return (
    <motion.img
      src={c.src}
      loading="lazy"
      decoding="async"
      alt=""
      aria-hidden
      className="pointer-events-none absolute select-none will-change-transform"
      style={{ top: c.top, left: c.left, width: c.w, x, y, scale, opacity, filter: `blur(${c.blur ?? 1.5}px) brightness(${c.src === cloud2 ? 1.3 : 1.08})` }}
    />
  );
}

export function CloudHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.4 });
  const whooshed = useRef(false);
  const melodyPlayed = useRef(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!whooshed.current && v > 0.08) {
      whooshed.current = true;
      playWhoosh();
    } else if (whooshed.current && v < 0.02) {
      whooshed.current = false;
    }
    // Music-box "Happy Birthday" as the photo and greeting come into view.
    if (!melodyPlayed.current && v > 0.5) {
      melodyPlayed.current = true;
      playBirthdayMelody();
    } else if (melodyPlayed.current && v < 0.2) {
      melodyPlayed.current = false;
    }
  });

  const skyScale = useTransform(p, [0, 1], [1.15, 1]);
  const photoOpacity = useTransform(p, [0.2, 0.5], [0, 1]);
  const photoScale = useTransform(p, [0.2, 0.7], [0.75, 1]);
  const photoY = useTransform(p, [0.2, 0.7], ["8vh", "0vh"]);
  const textOpacity = useTransform(p, [0.55, 0.75], [0, 1]);
  const textY = useTransform(p, [0.55, 0.8], [40, 0]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} className="relative h-[350vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.img src={sky} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ scale: skyScale }} />

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4">
          <motion.div
            style={{ opacity: photoOpacity, scale: photoScale, y: photoY }}
            className="overflow-hidden rounded-2xl border-4 border-paper shadow-2xl"
          >
            <img src={photo} alt="Prionti" loading="lazy" decoding="async" className="h-auto max-h-[58vh] w-auto max-w-[85vw] object-contain" />
          </motion.div>
          <motion.h1
            style={{ opacity: textOpacity, y: textY }}
            className="font-script text-glow text-center text-5xl leading-tight text-paper md:text-8xl"
          >
            Happy Birthday, Prionti
          </motion.h1>
        </div>

        {CLOUDS.map((c, i) => (
          <Cloud key={i} c={c} p={p} />
        ))}

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center font-serif text-lg italic text-leather"
        >
          Scroll to begin
          <div className="mx-auto mt-2 h-10 w-px animate-pulse bg-leather" />
        </motion.div>
      </div>
    </section>
  );
}
