import { useState } from "react";
import { playPageFlip } from "./sounds";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import b1 from "@/assets/images/book1.jpg";
import b2 from "@/assets/images/book2.jpg";
import b3 from "@/assets/images/book3.jpg";
import b4 from "@/assets/images/book4.jpg";
import b5 from "@/assets/images/book5.jpg";
import b6 from "@/assets/images/book6.jpg";
import cake from "@/assets/images/book-cake.png";
import balloons from "@/assets/images/book-balloons.png";

// Each leaf has a front and back face. Leaf 0 front is the cover.
// Replace `null` with an image URL to fill a page.
const PAGE_IMAGES: (string | null)[] = [b1, b2, b3, b4, b5, b6];

type Face = { kind: "cover" } | { kind: "page"; n: number } | { kind: "end" };

const LEAVES: { front: Face; back: Face }[] = (() => {
  const leaves: { front: Face; back: Face }[] = [];
  let n = 0;
  leaves.push({ front: { kind: "cover" }, back: { kind: "page", n: n++ } });
  while (n < PAGE_IMAGES.length) {
    const front: Face = { kind: "page", n: n++ };
    const back: Face = n < PAGE_IMAGES.length ? { kind: "page", n: n++ } : { kind: "end" };
    leaves.push({ front, back });
  }
  return leaves;
})();

function FaceView({ face, side }: { face: Face; side: "front" | "back" }) {
  if (face.kind === "cover") {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-r-xl border-l-8 border-leather bg-leather p-8 text-gold shadow-inner">
        <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-gold/60">
          <span className="font-serif text-sm uppercase tracking-[0.4em]">Our</span>
          <h2 className="font-script text-6xl md:text-7xl">Memories</h2>
          <span className="mt-4 h-px w-16 bg-gold" />
          <span className="mt-6 font-serif text-xs italic opacity-80">tap to open</span>
        </div>
      </div>
    );
  }
  const rounded = side === "front" ? "rounded-r-xl" : "rounded-l-xl";
  if (face.kind === "end") {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-paper ${rounded}`}>
        <p className="font-script text-4xl text-leather">The end… for now</p>
      </div>
    );
  }
  const img = PAGE_IMAGES[face.n];
  return (
    <div className={`relative h-full w-full bg-paper ${rounded}`}>
      <img
        src={balloons}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={816}
        height={816}
        className={`pointer-events-none absolute top-[1%] h-[12%] w-[16%] object-contain ${face.n % 2 === 0 ? "right-[2%] rotate-12" : "left-[2%] -rotate-12"}`}
      />
      <div className="absolute inset-x-[12%] top-[13%] bottom-[15%] flex items-center justify-center overflow-hidden rounded-md border border-border bg-muted">
        {img ? (
          <img src={img} alt={`Memory ${face.n + 1}`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <ImageIcon className="h-10 w-10" />
            <span className="font-serif italic">Photo coming soon</span>
          </div>
        )}
      </div>
      <img
        src={cake}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={816}
        height={816}
        className={`pointer-events-none absolute bottom-[1%] h-[13%] w-[17%] object-contain ${face.n % 2 === 0 ? "left-[2%] -rotate-6" : "right-[2%] rotate-6"}`}
      />
      <p className="absolute inset-x-0 bottom-[4%] text-center font-serif text-sm text-muted-foreground">{face.n + 1}</p>
    </div>
  );
}

export function MemoryBook() {
  const [flipped, setFlipped] = useState(0);
  const total = LEAVES.length;
  const next = () => {
    if (flipped >= total) return;
    playPageFlip();
    setFlipped(flipped + 1);
  };
  const prev = () => {
    if (flipped <= 0) return;
    playPageFlip();
    setFlipped(flipped - 1);
  };
  const isOpen = flipped > 0 && flipped < total;
  const shift = flipped === 0 ? "-25%" : flipped === total ? "25%" : "0%";

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-10 overflow-hidden bg-background px-4 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-script text-5xl text-leather md:text-6xl"
      >
        A book of us
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 60 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
        className="perspective-book w-full max-w-4xl"
      >
        <motion.div
          animate={{ x: shift }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          onClick={next}
          className="relative mx-auto aspect-[3/2] w-full cursor-pointer"
          role="button"
          aria-label="Flip page"
        >
          {/* spine shadow when open */}
          <div className={`absolute inset-y-2 left-1/2 w-6 -translate-x-1/2 rounded-full bg-foreground/20 blur-md transition-opacity duration-700 ${isOpen ? "opacity-100" : "opacity-0"}`} />
          {LEAVES.map((leaf, i) => {
            const isFlipped = i < flipped;
            const z = isFlipped ? i + 1 : total - i + total;
            return (
              <motion.div
                key={i}
                className="preserve-3d absolute left-1/2 top-0 h-full w-1/2 origin-left will-change-transform"
                style={{ zIndex: z }}
                initial={false}
                animate={{ rotateY: isFlipped ? -180 : 0 }}
                transition={{ type: "spring", stiffness: 55, damping: 16, mass: 1 }}
              >
                <div className="backface-hidden absolute inset-0 shadow-xl">
                  <FaceView face={leaf.front} side="front" />
                </div>
                <div className="backface-hidden absolute inset-0 shadow-xl [transform:rotateY(180deg)]">
                  <FaceView face={leaf.back} side="back" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="flex items-center gap-6 font-serif text-leather">
        <button onClick={prev} disabled={flipped === 0} className="rounded-full border border-leather p-3 transition hover:bg-leather hover:text-paper disabled:opacity-30" aria-label="Previous page">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-sm italic">Click the book to turn a page</span>
        <button onClick={next} disabled={flipped === total} className="rounded-full border border-leather p-3 transition hover:bg-leather hover:text-paper disabled:opacity-30" aria-label="Next page">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
