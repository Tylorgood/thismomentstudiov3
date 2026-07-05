import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { PORTFOLIO } from "@/constants/testIds";

const tiles = [
  {
    id: "midnight-ritual",
    title: "Midnight Ritual",
    type: "Live Show · 2025",
    image: "https://images.unsplash.com/photo-1657208431551-cbf415b8ef26?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "aurora-gala",
    title: "Aurora Gala",
    type: "Private Event",
    image: "https://images.unsplash.com/photo-1561065270-5c2af775b542?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "afterglow",
    title: "Afterglow",
    type: "Brand Film",
    image: "https://images.unsplash.com/photo-1546081614-6f95a437dc2c?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "velvet-echo",
    title: "Velvet Echo",
    type: "Tour Campaign",
    image: "https://images.unsplash.com/photo-1593573969589-c416b9c926de?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "neon-cathedral",
    title: "Neon Cathedral",
    type: "Visual Album",
    image: "https://images.unsplash.com/photo-1760404699858-e82e12a266cb?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "closing-set",
    title: "Closing Set",
    type: "Festival",
    image: "https://images.unsplash.com/photo-1546081614-6f95a437dc2c?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
];

function Tile({ t, i }) {
  // Rotate tiles slightly for a "video wall" perspective look
  const rotate = i % 2 === 0 ? -2 : 2;
  const yOff = (i % 3) * 8;

  return (
    <motion.button
      data-testid={PORTFOLIO.tile(t.id)}
      initial={{ opacity: 0, y: 60, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: yOff, rotate }}
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ rotate: 0, y: yOff - 8, scale: 1.03 }}
      transition={{ duration: 0.9, delay: i * 0.06 }}
      className="group relative overflow-hidden aspect-video glass cursor-pointer text-left"
      style={{ transformStyle: "preserve-3d" }}
    >
      <img
        src={t.image}
        alt={t.title}
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-[900ms]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center gap-2 text-[9px] tracking-[0.4em] uppercase text-white/70">
          <span className="h-px w-6 bg-gold" />
          {t.type}
        </div>
        <div className="flex items-end justify-between">
          <h4 className="font-display text-white text-2xl md:text-3xl tracking-tight leading-tight">
            {t.title}
          </h4>
          <span className="glass h-11 w-11 rounded-full flex items-center justify-center group-hover:bg-gold group-hover:text-ink-950 transition-colors">
            <Play size={14} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export default function PortfolioWall() {
  return (
    <section
      id="portfolio"
      data-testid={PORTFOLIO.section}
      className="relative py-24 md:py-40 px-6 md:px-16 bg-ink-950 overflow-hidden"
    >
      {/* soft light overlays */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[140px]" />

      <div className="relative max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-16 md:mb-24 gap-8 flex-col md:flex-row">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
                Portfolio · The Wall
              </span>
            </div>
            <h2 className="font-display text-white text-4xl md:text-6xl leading-[1] tracking-tight">
              Moments <span className="italic text-white/80">already lived.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-sm md:text-base leading-relaxed">
            A living wall of shows, films, and events we&apos;ve produced. Placeholders
            shown — full case studies drop with each release.
          </p>
        </div>

        {/* Featured Moment */}
        <motion.div
          data-testid={PORTFOLIO.featured}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="relative mb-16 md:mb-24 overflow-hidden glass aspect-[16/8]"
        >
          <img
            src="https://images.unsplash.com/photo-1657208431551-cbf415b8ef26?crop=entropy&cs=srgb&fm=jpg&w=1800&q=85"
            alt="Featured moment"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/40 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-14">
            <div className="text-[10px] tracking-[0.4em] uppercase text-gold">
              Featured Moment
            </div>
            <div className="max-w-2xl">
              <h3 className="font-display text-white text-3xl md:text-5xl leading-tight tracking-tight">
                Midnight Ritual — a sold-out anniversary show reimagined as a
                cinematic ceremony.
              </h3>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-[10px] tracking-[0.32em] uppercase text-white/70">
                <span>Concept</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>Production</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>Result · 3.2M streams</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {tiles.map((t, i) => (
            <Tile key={t.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
