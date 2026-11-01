import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import curtain from "@/assets/images/curtain.jpg";
import { playWhoosh, playPop, playBirthdayMelody } from "./sounds";
import { SofaOpening } from "./SofaOpening";

type Stage = "closed" | "remote" | "tv" | "opening" | "count" | "wish" | "done";
const TARGET = 19;
const FLOWERS = ["🌸", "🌺", "🌷", "🌹", "💐", "🌼"];

function Candle({ lit }: { lit: boolean }) {
  return (
    <div className="relative mx-auto flex h-40 w-10 flex-col items-center justify-end">
      <AnimatePresence>
        {lit && (
          <motion.div
            key="flame"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [1, 1.12, 0.95, 1.08, 1], opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0, y: 10, transition: { duration: 0.6 } }}
            transition={{ scaleY: { repeat: Infinity, duration: 0.9 }, opacity: { duration: 0.4 } }}
            style={{
              originY: 1,
              background: "radial-gradient(ellipse at 50% 70%, oklch(0.98 0.08 95), oklch(0.82 0.18 70) 45%, oklch(0.62 0.22 35) 75%, transparent 80%)",
              boxShadow: "0 0 30px 10px oklch(0.85 0.17 75 / 0.55)",
            }}
            className="absolute bottom-[104px] h-12 w-6 rounded-[50%_50%_50%_50%/60%_60%_40%_40%]"
          />
        )}
        {!lit && (
          <motion.div
            key="smoke"
            initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, y: -60, scale: 1.6 }}
            transition={{ duration: 2 }}
            className="absolute bottom-[110px] h-8 w-4 rounded-full bg-muted-foreground/40 blur-md"
          />
        )}
      </AnimatePresence>
      <div className="absolute bottom-[100px] h-3 w-0.5 bg-foreground/80" />
      <div
        className="h-[100px] w-8 rounded-t-md"
        style={{ background: "repeating-linear-gradient(135deg, oklch(0.95 0.03 80) 0 10px, oklch(0.7 0.15 20) 10px 18px)" }}
      />
    </div>
  );
}

export function CurtainIntro({ onEnter }: { onEnter: () => void }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [n, setN] = useState(0);
  const [ready, setReady] = useState(false);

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
      const t = setTimeout(() => { setStage("wish"); playBirthdayMelody(); }, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setN((x) => x + 1); playPop(); }, n === 0 ? 500 : 220);
    return () => clearTimeout(t);
  }, [stage, n]);

  useEffect(() => {
    if (stage === "remote") {
      const t = setTimeout(() => { setStage("tv"); playPop(); }, 900);
      return () => clearTimeout(t);
    }
    if (stage === "tv") {
      const t = setTimeout(() => { setStage("opening"); playWhoosh(); }, 1100);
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
                <motion.div
                  key={n}
                  initial={{ scale: 1.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="font-serif text-8xl font-bold text-gold text-glow md:text-9xl"
                >
                  {n}
                </motion.div>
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
              <SofaOpening key="sofa" stage={stage} ready={ready} onOpen={open} />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
