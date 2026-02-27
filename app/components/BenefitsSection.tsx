"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const items = [
  {
    title: "Instant transactions",
    description:
      "Up to 120K TPS with near-zero latency for real-time applications.",
  },
  {
    title: "AI‑powered security",
    description:
      "Continuous anomaly detection protects your users and data 24/7.",
  },
  {
    title: "Developer friendly",
    description: "Modern APIs, clear docs and SDKs for the most popular stacks.",
  },
  {
    title: "Predictable fees",
    description:
      "Flat, transparent pricing so you always know how much your workloads cost.",
  },
  {
    title: "On‑chain analytics",
    description:
      "Built-in observability for transactions, smart contracts and AI agents.",
  },
  {
    title: "Global infrastructure",
    description:
      "Geo-distributed validators keep your applications online everywhere.",
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function BenefitsSection() {
  return (
    <motion.section
      id="benefits"
      className="mx-auto mt-32 max-w-[1200px] px-4 text-center md:text-left"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="bg-gradient-to-r from-pink-500 via-purple-400 to-sky-400 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
        Why teams choose our AI blockchain
      </h2>
      <p className="mt-4 text-sm text-zinc-300 md:text-base">
        Built for financial, gaming and AI products that cannot afford downtime
        or slow confirmations.
      </p>

      <motion.div
        className="mt-10 grid gap-6 md:grid-cols-3"
        variants={containerVariants}
      >
        {items.map((item) => (
          <motion.article
            key={item.title}
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.02,
              boxShadow: "0 0 55px rgba(168,85,247,0.75)",
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="rounded-3xl border border-white/5 bg-black/40 p-6"
          >
            <Image
              src="/svg-card.svg"
              alt={item.title}
              width={30}
              height={30}
              className="mb-4"
            />
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-zinc-300">{item.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}

