import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import rest from "@/assets/images/tv-room-rest.jpg";
import remote from "@/assets/images/tv-room-remote.jpg";
import curtain from "@/assets/images/curtain.jpg";

export function SofaOpening({ stage, ready, onOpen }: {
  stage: "closed" | "remote" | "tv";
  ready: boolean;
  onOpen: () => void;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="sofa-opening absolute inset-0 z-20 flex items-center justify-center overflow-hidden bg-foreground"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      data-opening-stage={stage}
    >
      <motion.div
        className="sofa-opening-scene relative shrink-0"
        animate={{ scale: stage === "tv" && !reducedMotion ? 3 : 1 }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      >
        <img src={rest} alt="The girl sitting on a sofa beside her TV remote" className="absolute inset-0 h-full w-full" />
        <motion.img
          src={remote}
          alt="The girl picking up the remote and pressing it toward the TV"
          className="absolute inset-0 h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "closed" ? 0 : 1 }}
          transition={{ duration: 0.65 }}
        />
        <motion.div
          className="sofa-tv-screen absolute overflow-hidden bg-leather"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "tv" ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          <img src={curtain} alt="Red curtains appearing on the television" className="h-full w-full object-cover" />
        </motion.div>
      </motion.div>
      {stage === "closed" && (
        <Button
          disabled={!ready}
          aria-busy={!ready}
          onClick={onOpen}
          variant="outline"
          className="absolute bottom-[7%] left-1/2 h-auto -translate-x-1/2 rounded-full border-2 border-gold bg-leather/90 px-12 py-4 font-serif text-xl text-gold uppercase shadow-2xl hover:bg-gold hover:text-leather"
        >Open</Button>
      )}
    </motion.div>
  );
}