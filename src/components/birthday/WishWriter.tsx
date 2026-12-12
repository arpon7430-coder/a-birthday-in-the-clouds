import { motion } from "framer-motion";

export function WishWriter() {
  return (
    <section className="px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="font-script text-5xl text-leather md:text-6xl">A wish for you</h2>
        <p className="mt-10 font-serif text-xl leading-relaxed text-foreground">
          Happy birthday! Hope you have a great day filled with happiness, laughter, and good memories. Wishing you lots of success, good health, and all the best for the year ahead. Enjoy your special day! 🎂
        </p>
      </motion.div>
    </section>
  );
}
