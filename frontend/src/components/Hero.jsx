import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Volume2, VolumeX } from "lucide-react";
import Scene3D from "@/components/Scene3D";
import { HERO } from "@/constants/testIds";
import { track } from "@/lib/analytics";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1657208431551-cbf415b8ef26?crop=entropy&cs=srgb&fm=jpg&w=2000&q=80";

export default function Hero({ reducedMotion, quality }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [muted, setMuted] = useState(true);
  const [canvasFailed, setCanvasFailed] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollTo = (hash) => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="enter-the-moment"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-950"
    >
      {/* 3D canvas OR image fallback */}
      {!reducedMotion && !canvasFailed ? (
        <ErrorBoundary onError={() => setCanvasFailed(true)}>
          <Scene3D pointerRef={pointerRef} quality={quality} />
        </ErrorBoundary>
      ) : (
        <img
          src={FALLBACK_IMG}
          alt="Dark cinematic stage with fog and lights"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          loading="eager"
        />
      )}

      {/* Atmospheric CSS overlays */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="beam animate-beam-sweep" style={{ top: "-10%" }} />
        <div
          className="beam animate-beam-sweep"
          style={{ top: "20%", animationDelay: "-3s", opacity: 0.6 }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-ink-950/70 to-transparent" />
      </div>

      {/* Content overlay */}
      <div className="relative z-20 h-full flex flex-col justify-end md:justify-center pb-16 md:pb-0 px-6 md:px-16">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
              Scene 01 · Enter the Moment
            </span>
          </motion.div>

          <motion.h1
            data-testid={HERO.headline}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1.1 }}
            className="font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.95] tracking-tight text-balance"
          >
            Live shows.
            <br />
            Private events.
            <br />
            <span className="italic font-normal text-white/90">
              Cinematic moments
            </span>
            <br />
            <span className="text-gold">built to be remembered.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed"
          >
            This Moment Studio designs immersive experiences for artists, venues,
            creators, and unforgettable nights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <button
              data-testid={HERO.bookCta}
              onClick={() => {
                track("hero_book_cta");
                scrollTo("#book");
              }}
              className="group inline-flex items-center justify-center gap-3 bg-gold text-ink-950 px-8 py-4 text-[11px] tracking-[0.32em] uppercase font-medium hover:bg-white transition-colors cursor-pointer"
            >
              Create Your Moment
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              data-testid={HERO.seeCta}
              onClick={() => {
                track("hero_see_cta");
                scrollTo("#portfolio");
              }}
              className="group inline-flex items-center justify-center gap-3 glass text-white px-8 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Play size={14} className="text-gold" />
              See the Experience
            </button>
          </motion.div>
        </div>

        {/* Bottom meta */}
        <div className="hidden md:flex absolute bottom-8 left-16 right-16 items-end justify-between text-[10px] tracking-[0.32em] uppercase text-white/40">
          <div className="flex items-center gap-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold animate-glow-pulse" />
            <span>Now Casting · 2026 Season</span>
          </div>
          <button
            data-testid={HERO.audioToggle}
            onClick={() => setMuted((v) => !v)}
            className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle ambient sound"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            {muted ? "Ambient · Muted" : "Ambient · Live"}
          </button>
          <div>Scroll deeper ↓</div>
        </div>
      </div>
    </section>
  );
}

/* -------- Error boundary specifically for the WebGL canvas -------- */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    this.props.onError?.(err);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
