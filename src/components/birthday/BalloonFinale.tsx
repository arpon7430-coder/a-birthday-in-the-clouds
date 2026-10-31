import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "framer-motion";
import { playPop } from "./sounds";

const WORDS = ["Have", "A", "Good", "Day"];
const COLORS = ["var(--leather)", "var(--gold)", "oklch(0.7 0.14 15)", "oklch(0.62 0.1 200)"];

export function BalloonFinale() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [popped, setPopped] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.max(0, Math.min(4, Math.floor((v - 0.15) / 0.17) + 1));
    setPopped((prev) => {
      if (n > prev) playPop();
      return n;
    });
  });

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <p className="absolute top-12 font-serif italic text-muted-foreground">Keep scrolling to pop the balloons</p>
        <div className="flex items-end gap-6 md:gap-14">
          {WORDS.map((word, i) => (
            <div key={word} className="relative flex h-64 w-20 items-center justify-center md:w-28">
              <AnimatePresence>
                {i >= popped && (
                  <motion.div
                    key="b"
                    className="absolute inset-0 flex flex-col items-center"
                    animate={{ y: [0, -14, 0], rotate: [-3, 3, -3] }}
                    exit={{ scale: 1.6, opacity: 0, transition: { duration: 0.18 } }}
                    transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div
                      className="h-28 w-20 rounded-[50%] shadow-xl md:h-36 md:w-28"
                      style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in oklab, ${COLORS[i]} 40%, white), ${COLORS[i]} 65%)` }}
                    />
                    <div className="h-0 w-0 border-x-[6px] border-b-[10px] border-x-transparent" style={{ borderBottomColor: COLORS[i] }} />
                    <div className="h-24 w-px bg-muted-foreground/50" />
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {i < popped && (
                  <>
                    {Array.from({ length: 10 }).map((_, k) => (
                      <motion.span
                        key={`c${k}`}
                        className="absolute h-2 w-2 rounded-full"
                        style={{ background: COLORS[(i + k) % 4] }}
                        initial={{ x: 0, y: -40, opacity: 1 }}
                        animate={{ x: Math.cos(k * 0.63) * 90, y: -40 + Math.sin(k * 0.63) * 90, opacity: 0 }}
                        transition={{ duration: 0.8 }}
                      />
                    ))}
                    <motion.span
                      key="w"
                      className="font-script text-5xl text-leather text-glow md:text-7xl"
                      initial={{ scale: 0.3, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: -40 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    >
                      {word}
                    </motion.span>
                  </>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
