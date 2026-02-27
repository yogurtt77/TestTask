const testimonials = [
  {
    name: "Amelia Chen",
    role: "Founder, Nova Finance",
    quote:
      "We moved our settlement layer here and cut confirmation times from minutes to seconds without sacrificing security.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "CTO, Quantum Games",
    quote:
      "The combination of high throughput and AI‑driven monitoring lets us ship ambitious on‑chain features safely.",
    rating: 5,
  },
  {
    name: "Sara Patel",
    role: "Lead Engineer, Lumen AI",
    quote:
      "Integration was straightforward and the observability tools are miles ahead of other chains we've tried.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="mx-auto mt-32 max-w-[1200px] px-4 text-center"
    >
      <h2 className="bg-gradient-to-r from-pink-500 via-purple-400 to-sky-400 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
        Trusted by product teams worldwide
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex h-full flex-col justify-between rounded-3xl border border-white/5 bg-black/50 p-6 text-left shadow-[0_0_40px_rgba(15,23,42,0.8)]"
          >
            <div>
              <div className="flex items-center gap-1 text-pink-400">
                {"★★★★★".slice(0, t.rating)}
              </div>
              <blockquote className="mt-4 text-sm text-zinc-200">
                “{t.quote}”
              </blockquote>
            </div>
            <figcaption className="mt-6 text-sm text-zinc-400">
              <span className="block text-white">{t.name}</span>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

