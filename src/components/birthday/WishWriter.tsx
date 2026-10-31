import { useState } from "react";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { createBirthdayWish } from "@/lib/wish.functions";

const TONES = ["heartfelt", "funny", "poetic"] as const;

export function WishWriter() {
  const write = useServerFn(createBirthdayWish);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [memory, setMemory] = useState("");
  const [tone, setTone] = useState<(typeof TONES)[number]>("heartfelt");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const r = await write({ data: { name, relation, memory, tone } });
      if ("message" in r && r.message) setResult(r.message);
      else setError(("error" in r && r.error) || "Something went wrong.");
    } catch {
      setError("Please fill in your name and a memory (at least a few words).");
    } finally {
      setLoading(false);
    }
  }

  const field =
    "w-full rounded-md border border-leather/30 bg-paper px-4 py-3 font-serif text-lg text-foreground outline-none focus:border-gold";

  return (
    <section className="px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="font-script text-5xl text-leather md:text-6xl">Leave a Wish</h2>
        <p className="mt-2 font-serif italic text-muted-foreground">
          Share a memory, and we'll turn it into a heartfelt birthday message.
        </p>
      </motion.div>

      <form onSubmit={submit} className="mx-auto mt-10 max-w-2xl space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
          <input className={field} placeholder="How you know them (optional)" value={relation} onChange={(e) => setRelation(e.target.value)} maxLength={80} />
        </div>
        <textarea
          className={`${field} min-h-32`}
          placeholder="A favorite memory, an inside joke, or what you love about them…"
          value={memory}
          onChange={(e) => setMemory(e.target.value)}
          maxLength={1200}
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {TONES.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setTone(t)}
                className={`rounded-full border px-4 py-1 font-serif capitalize transition ${tone === t ? "border-leather bg-leather text-paper" : "border-leather/30 text-leather"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-leather px-6 py-3 font-serif text-lg text-paper transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Writing your wish…" : "Create my message"}
          </button>
        </div>
        {error && <p className="text-center font-serif text-destructive">{error}</p>}
      </form>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-10 max-w-2xl rounded-lg border border-gold/50 bg-paper p-8 text-center shadow-lg"
        >
          <p className="whitespace-pre-line font-serif text-xl leading-relaxed text-foreground">{result}</p>
          <p className="mt-4 font-script text-3xl text-leather">— {name}</p>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(`${result}\n— ${name}`)}
            className="mt-4 font-serif text-sm text-muted-foreground underline"
          >
            Copy message
          </button>
        </motion.div>
      )}
    </section>
  );
}
