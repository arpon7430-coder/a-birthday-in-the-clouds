import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import { CloudHero } from "@/components/birthday/CloudHero";
import { MemoryBook } from "@/components/birthday/MemoryBook";
import { WishWriter } from "@/components/birthday/WishWriter";
import { CurtainIntro } from "@/components/birthday/CurtainIntro";
import { BalloonFinale } from "@/components/birthday/BalloonFinale";
import { GiftReveal } from "@/components/birthday/GiftReveal";
import p2 from "@/assets/images/photo2.jpg";
import p3 from "@/assets/images/photo3.jpg";
import p4 from "@/assets/images/photo4.jpg";
import p5 from "@/assets/images/photo5.jpg";
import p6 from "@/assets/images/photo6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday — A Little Sky of Memories" },
      { name: "description", content: "A birthday surprise: clouds part, photos swing on a string, and a book of memories opens." },
      { property: "og:title", content: "Happy Birthday — A Little Sky of Memories" },
      { property: "og:description", content: "Clouds part, photos swing on a string, and a book of memories opens." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLIDES = [
  { image: p2, title: "That Smile", caption: "The one that lights up every room." },
  { image: p3, title: "Golden Moments", caption: "Days we never want to forget." },
  { image: p4, title: "Pure Grace", caption: "Elegant, always." },
  { image: p5, title: "Little Joys", caption: "Laughter in every frame." },
  { image: p6, title: "Forever You", caption: "Here's to another beautiful year." },
];

function Index() {
  return (
    <main className="bg-background">
      <CurtainIntro onEnter={() => {}} />
      <CloudHero />
      <section className="relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute inset-x-0 top-10 z-10 text-center"
        >
          <h2 className="font-script text-5xl text-leather md:text-6xl">Captured Moments</h2>
          <p className="mt-2 font-serif italic text-muted-foreground">Drag the string to see more</p>
        </motion.div>
        <PolaroidLineCarousel slides={SLIDES} cardWidth={300} autoplay={4000} />
      </section>
      <MemoryBook />
      <WishWriter />
      <GiftReveal />
      <BalloonFinale />
    </main>
  );
}
