import React from "react";
import { motion } from "framer-motion";

/**
 * Scene divider between major sections — light sweep + scene label.
 */
export default function SceneDivider({ number, title, subtitle }) {
  return (
    <section
      aria-hidden="true"
      className="relative py-20 md:py-28 px-6 md:px-16 bg-ink-950 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="beam animate-beam-sweep" style={{ top: "20%" }} />
      </div>
      <div className="relative max-w-[1400px] mx-auto flex items-center gap-10">
        <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <div className="text-[10px] tracking-[0.5em] uppercase text-gold mb-3">
            {number}
          </div>
          <div className="font-display italic text-white text-3xl md:text-5xl tracking-tight">
            {title}
          </div>
          {subtitle && (
            <div className="mt-3 text-[10px] tracking-[0.4em] uppercase text-white/40">
              {subtitle}
            </div>
          )}
        </motion.div>
        <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </section>
  );
}
