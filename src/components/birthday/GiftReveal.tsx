import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import giftPhoto from "@/assets/images/birthday-gift.png";

export function GiftReveal() {
  const [opened, setOpened] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="gift-heading" className="overflow-hidden px-4 py-12 md:py-28">
      <h2 id="gift-heading" className="text-center font-script text-5xl leading-tight text-leather md:text-6xl">One last surprise for you</h2>
      <motion.div
        initial={{ opacity: 0, y: reducedMotion ? 0 : 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto mt-10 h-[540px] w-full max-w-lg sm:h-[640px] md:h-[700px]"
      >
        <motion.div
          initial={false}
          className="pointer-events-none absolute inset-x-0 bottom-[195px] top-0 overflow-hidden md:bottom-[225px]"
          aria-hidden={!opened}
        >
          <motion.img
            src={giftPhoto}
            loading="lazy"
            decoding="async"
            alt="A birthday photo collage for Prionti Modak"
            initial={false}
            animate={{
              y: opened ? (reducedMotion ? "0%" : ["105%", "-2%", "0%"]) : "105%",
              rotate: opened ? (reducedMotion ? 0 : [-4, 1, 0]) : -4,
              opacity: opened ? 1 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.8,
              delay: opened && !reducedMotion ? 0.45 : 0,
              times: [0, 0.8, 1],
              ease: [0.32, 0, 0.18, 1],
              opacity: { duration: 0.15, delay: opened && !reducedMotion ? 0.45 : 0 },
            }}
            className="absolute inset-x-0 bottom-0 mx-auto block h-auto w-full max-w-[300px] rounded-sm sm:max-w-[380px]"
          />
        </motion.div>
        <Button
          variant="ghost"
          aria-label={opened ? "Gift opened" : "Open gift"}
          aria-expanded={opened}
          onClick={() => setOpened(true)}
          disabled={opened}
          className="absolute bottom-0 left-1/2 h-[220px] w-[250px] -translate-x-1/2 rounded-none p-0 hover:bg-transparent disabled:opacity-100 md:h-[250px] md:w-[290px]"
        >
          <span aria-hidden="true" className="gift-box-body absolute inset-x-2 bottom-0 top-12 rounded-b-md">
            <span className="gift-ribbon absolute inset-y-0 left-1/2 w-12 -translate-x-1/2" />
          </span>
          <motion.span
            aria-hidden="true"
            className="gift-box-lid absolute inset-x-0 top-8 z-20 h-14 rounded-sm"
            initial={false}
            animate={{
              y: opened ? (reducedMotion ? -65 : [0, -12, -80, 30]) : 0,
              x: opened ? (reducedMotion ? 120 : [0, -3, 55, 145]) : 0,
              rotate: opened ? (reducedMotion ? 35 : [0, -3, 12, 38]) : 0,
              opacity: opened ? [1, 1, 1, 0] : 1,
            }}
            transition={{ duration: reducedMotion ? 0 : 1.15, times: [0, 0.18, 0.65, 1], ease: "easeInOut" }}
          >
            <span className="gift-ribbon absolute inset-y-0 left-1/2 w-12 -translate-x-1/2" />
            <span className="gift-bow gift-bow-left" />
            <span className="gift-bow gift-bow-right" />
            <span className="gift-bow-knot" />
          </motion.span>
        </Button>
      </motion.div>
    </section>
  );
}