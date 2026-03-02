import Image from "next/image";
import { Header } from "./components/Header";
import { BenefitsSection } from "./components/BenefitsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { SiteFooter } from "./components/SiteFooter";

export default function Home() {
  const reviewsJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Serendale AI Network",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "3",
    },
    review: [
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Amelia Chen" },
        reviewBody:
          "We moved our settlement layer here and cut confirmation times from minutes to seconds without sacrificing security.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Michael Torres" },
        reviewBody:
          "The combination of high throughput and AI‑driven monitoring lets us ship ambitious on‑chain features safely.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Sara Patel" },
        reviewBody:
          "Integration was straightforward and the observability tools are miles ahead of other chains we've tried.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-[#050312] to-black">
      <Header />

      <main className="mx-auto max-w-[1200px]">
        <section
          id="hero"
          className="flex w-full flex-col items-center text-center"
        >
          <div className="flex w-full flex-col items-center text-center mt-50">
          <h1 className="bg-gradient-to-r from-pink-500 via-purple-400 to-sky-400 bg-clip-text text-4xl font-medium uppercase tracking-[0.08em] text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            The Next‑Gen AI Blockchain
          </h1>

          <p className="mt-2 text-3xl font-medium sm:text-4xl md:text-5xl lg:text-6xl">
            Infinitely scalable.
          </p>

          <p className="mt-4 max-w-2xl text-sm text-zinc-200 sm:text-base">
            Serendale AI delivers 120K TPS with instant finality and AI-based<br/>
            data security. Proof-of-Stake consensus keeps your financial,<br/>
            gaming and AI workloads predictable and safe.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row z-10">
            <div className="inline-flex rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 p-[2px] transition-transform duration-200 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(236,72,153,0.7)]">
              <button className="rounded-full bg-black px-10 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-black/80">
                Get started
              </button>
            </div>
            <div className="inline-flex rounded-full border border-white p-[2px] transition-transform duration-200 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(255,255,255,0.7)]">
              <button className="rounded-full bg-black px-10 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1a1a1a]">
                Read more
              </button>
            </div>
          </div>
          </div>
        </section>

        <section className="hidden w-full justify-center mt-[-90px] md:flex">
          <div className="relative w-full h-[480px]">
            <Image
              src="/main.webp"
              alt="Hero illustration"
              fill
              className="object-contain"
            />
          </div>
        </section>
        
        <BenefitsSection />
        <TestimonialsSection />
      </main>
      

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }}
      />
    </div>
  );
}
