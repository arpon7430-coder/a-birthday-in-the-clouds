import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import giftPhoto from "@/assets/images/birthday-gift.png";

export function GiftReveal() {
  const [opened, setOpened] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="gift-heading" className="overflow-hidden px-4 py-20 md:py-28">
      <h2 id="gift-heading" className="text-center font-script text-6xl text-leather">Gift</h2>
      <motion.div
        initial={{ opacity: 0, y: reducedMotion ? 0 : 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto mt-10 flex w-full max-w-lg flex-col items-center"
      >
        <motion.div
          initial={false}
          animate={{ height: opened ? "auto" : 0, opacity: opened ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[380px] overflow-hidden"
          aria-hidden={!opened}
        >
          <motion.img
            src={giftPhoto}
            alt="A birthday photo collage for Prionti Modak"
            initial={false}
            animate={{ y: opened ? 0 : 100, scale: opened ? 1 : 0.65, rotate: opened ? 0 : -5 }}
            transition={{ duration: reducedMotion ? 0 : 1.1, delay: opened ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="block h-auto w-full rounded-sm"
          />
        </motion.div>
        <Button
          variant="ghost"
          aria-label={opened ? "Gift opened" : "Open gift"}
          aria-expanded={opened}
          onClick={() => setOpened(true)}
          disabled={opened}
          className="relative mt-14 h-[220px] w-[250px] shrink-0 rounded-none p-0 hover:bg-transparent disabled:opacity-100 md:h-[250px] md:w-[290px]"
        >
          <span aria-hidden="true" className="gift-box-body absolute inset-x-2 bottom-0 top-12 rounded-b-md">
            <span className="gift-ribbon absolute inset-y-0 left-1/2 w-12 -translate-x-1/2" />
          </span>
          <motion.span
            aria-hidden="true"
            className="gift-box-lid absolute inset-x-0 top-8 z-20 h-14 rounded-sm"
            initial={false}
            animate={{ y: opened ? -65 : 0, x: opened ? 65 : 0, rotate: opened ? 18 : 0, opacity: opened ? 0 : 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeInOut" }}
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