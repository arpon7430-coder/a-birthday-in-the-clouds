import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import curtain from "@/assets/images/curtain.jpg";
import { playWhoosh, playCountdownChime, playBirthdayMelody } from "./sounds";
import { SofaOpening } from "./SofaOpening";
import { useOpeningImages } from "@/hooks/use-opening-images";

type Stage = "closed" | "remote" | "tv" | "opening" | "count" | "wish" | "done";
const TARGET = 19;
const FLOWERS = ["🌸", "🌺", "🌷", "🌹", "💐", "🌼"];

function Candle({ lit }: { lit: boolean }) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="birthday-candle relative mx-auto flex h-40 w-16 flex-col items-center justify-end" data-candle-lit={lit}>
      <AnimatePresence>
        {lit && (
          <motion.div
            key="flame"
            initial={{ scaleY: 0.7, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { scaleY: [1, 1.06, 0.98, 1.03, 1], rotate: [0, -2, 1, -1, 0], opacity: 1 }}
            exit={{ scaleY: 0, scaleX: 0.4, opacity: 0, rotate: 12, transition: { duration: 0.65 } }}
            transition={{ scaleY: { repeat: Infinity, duration: 1.9 }, rotate: { repeat: Infinity, duration: 2.3 }, opacity: { duration: 0.5 } }}
            className="candle-flame absolute bottom-[106px] h-11 w-5"
          >
            <span className="candle-flame-core absolute bottom-1 left-1/2 h-7 w-2 -translate-x-1/2" />
            <span className="candle-flame-base absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2" />
          </motion.div>
        )}
        {!lit && [0, 1, 2].map((i) => (
          <motion.div
            key={`smoke-${i}`}
            initial={{ opacity: 0, y: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.3, 0.15, 0], y: -75 - i * 12, x: [0, 7, -5, 10], scale: 1.8 }}
            transition={{ duration: 2.8, delay: 0.35 + i * 0.22, ease: "easeOut" }}
            className="candle-smoke absolute bottom-[108px] h-9 w-3 rounded-full blur-sm"
          />
        ))}
      </AnimatePresence>
      <div className="candle-wick absolute bottom-[98px] z-10 h-3 w-0.5 rounded-full" />
      <div className="candle-wax relative h-[100px] w-8 rounded-t-md">
        <span className="candle-wax-top absolute -top-1 inset-x-0 h-2 rounded-[50%]" />
        <span className="candle-drip absolute left-1 top-0 h-6 w-1.5 rounded-b-full" />
        <span className="candle-drip absolute right-1 top-0 h-3 w-1 rounded-b-full" />
      </div>
    </div>
  );
}

export function CurtainIntro({ onEnter }: { onEnter: () => void }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [n, setN] = useState(0);
  const [ready, setReady] = useState(false);
  const imagesReady = useOpeningImages();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = stage === "done" ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [stage]);

  useEffect(() => {
    if (stage !== "count") return;
    if (n >= TARGET) {
      const t = setTimeout(() => { setStage("wish"); playBirthdayMelody(true); }, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setN((x) => x + 1); playCountdownChime(n + 1); }, n === 0 ? 500 : 480);
    return () => clearTimeout(t);
  }, [stage, n]);

  useEffect(() => {
    if (stage === "remote") {
      const t = setTimeout(() => { setStage("tv"); playCountdownChime(); }, 900);
      return () => clearTimeout(t);
    }
    if (stage === "tv") {
      const t = setTimeout(() => { setStage("opening"); playWhoosh(true); }, 1100);
      return () => clearTimeout(t);
    }
    if (stage === "opening") {
      const t = setTimeout(() => setStage("count"), 2200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage]);

  const open = () => setStage("remote");

  const enter = () => {
    setStage("done");
    window.scrollTo(0, 0);
    setTimeout(onEnter, 900);
  };

  const curtainOpen = stage === "opening" || stage === "count" || stage === "wish" || stage === "done";

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="intro"
          exit={{ opacity: 0, transition: { duration: 0.9 } }}
          className="fixed inset-0 z-[100] overflow-hidden bg-leather"
        >
          {/* stage behind curtains */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--color-leather),var(--color-foreground))] px-6 text-center">
            {(stage === "count" || stage === "wish") && (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <Candle lit={stage === "count"} />
                <div className="relative mx-auto h-28 w-48 md:h-36" aria-live="off">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={n}
                      initial={{ y: reducedMotion ? 0 : 14, opacity: 0, scale: 0.97 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: reducedMotion ? 0 : -12, opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex items-center justify-center font-serif text-8xl font-bold tabular-nums text-gold text-glow md:text-9xl"
                    >{n}</motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {stage === "wish" && (
              <>
                {Array.from({ length: 28 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: -80, x: 0, opacity: 0, rotate: 0 }}
                    animate={{ y: "110vh", opacity: [0, 1, 1, 0.8], rotate: 360 * (i % 2 ? 1 : -1) }}
                    transition={{ duration: 5 + (i % 5), delay: (i % 10) * 0.25, repeat: Infinity, ease: "linear" }}
                    className="pointer-events-none absolute top-0 text-3xl"
                    style={{ left: `${(i * 37) % 100}%` }}
                  >
                    {FLOWERS[i % FLOWERS.length]}
                  </motion.span>
                ))}
                <motion.h1
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.4, duration: 1.2 }}
                  className="relative mt-6 font-script text-5xl leading-tight text-gold text-glow md:text-7xl"
                >
                  Happy Birthday
                  <br />
                  Prionti Modak
                </motion.h1>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  onClick={enter}
                  className="relative mt-8 rounded-full border border-gold px-10 py-3 font-serif text-lg tracking-widest text-gold uppercase transition hover:bg-gold hover:text-leather"
                >
                  Enter
                </motion.button>
              </>
            )}
          </div>

          {/* curtains */}
          {(["left", "right"] as const).map((side) => (
            <motion.div
              key={side}
              initial={false}
              animate={
                curtainOpen
                  ? { x: side === "left" ? "-100%" : "100%", scaleX: 0.6, skewY: side === "left" ? 2 : -2 }
                  : { x: 0, scaleX: 1, skewY: 0 }
              }
              transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1] }}
              style={{
                backgroundImage: `url(${curtain})`,
                backgroundSize: "cover",
                backgroundPosition: side === "left" ? "right center" : "left center",
                originX: side === "left" ? 0 : 1,
                boxShadow: "0 0 60px 10px oklch(0 0 0 / 0.6)",
              }}
              className={`absolute top-0 h-full w-1/2 ${side === "left" ? "left-0" : "right-0"}`}
            />
          ))}
          {/* valance */}
          <div
            className="absolute inset-x-0 top-0 h-16 shadow-2xl"
            style={{ backgroundImage: `url(${curtain})`, backgroundSize: "cover", borderBottom: "4px solid var(--color-gold)" }}
          />

          <AnimatePresence>
            {(stage === "closed" || stage === "remote" || stage === "tv") && (
              <SofaOpening key="sofa" stage={stage} ready={ready && imagesReady} onOpen={open} />
            )}
          </AnimatePresence>
          {!imagesReady && (
            <div role="status" aria-label="Loading birthday surprise" className="absolute inset-0 z-30 flex items-center justify-center bg-foreground">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold motion-reduce:animate-none" aria-hidden="true" />
              <span className="sr-only">Loading birthday surprise</span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
