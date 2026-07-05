import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { SERVICES } from "@/constants/testIds";

const services = [
  {
    id: "live-shows",
    title: "Live Show Production",
    tag: "Scene 02",
    body: "End-to-end concert & festival production — stage design, lighting, sound, and visuals engineered to move a room.",
    image:
      "https://images.unsplash.com/photo-1593573969589-c416b9c926de?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "private-events",
    title: "Private Event Design",
    tag: "Scene 03",
    body: "Weddings, launches, and after-hours moments styled with cinematic direction and immaculate detail.",
    image:
      "https://images.unsplash.com/photo-1561065270-5c2af775b542?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "brand-experiences",
    title: "Brand & Creator Landing Pages",
    tag: "Scene 04",
    body: "Immersive web experiences for artists and brands — the digital front door to your world.",
    image:
      "https://images.unsplash.com/photo-1760404699858-e82e12a266cb?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "music-campaigns",
    title: "Music + Visual Campaigns",
    tag: "Scene 05",
    body: "Rollout strategy, visual identity, and content that turns a release into a moment.",
    image:
      "https://images.unsplash.com/photo-1657208431551-cbf415b8ef26?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
  {
    id: "promo-packages",
    title: "Content Promo Packages",
    tag: "Scene 06",
    body: "Short-form and long-form promo content built for stages, socials, and everything in between.",
    image:
      "https://images.unsplash.com/photo-1546081614-6f95a437dc2c?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  },
];

function TiltCard({ svc, index }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 12,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 12,
  });
  const glowX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={ref}
      data-testid={SERVICES.card(svc.id)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.08 }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1000,
      }}
      className="group relative glass overflow-hidden aspect-[4/5] flex flex-col justify-between p-7 md:p-8 will-change-transform"
    >
      {/* moving glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px circle at ${glowX} ${glowY}, rgba(212,175,55,0.22), transparent 60%)`,
        }}
      />
      {/* reveal image */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      >
        <img
          src={svc.image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[1400ms]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
          {svc.tag}
        </span>
        <span className="text-[10px] tracking-[0.4em] uppercase text-white/40">
          0{index + 1} / 05
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="font-display text-white text-2xl md:text-3xl leading-tight tracking-tight">
          {svc.title}
        </h3>
        <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-[38ch]">
          {svc.body}
        </p>
        <div className="mt-6 h-px w-full bg-white/10 group-hover:bg-gold/60 transition-colors" />
        <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.32em] uppercase text-white/60 group-hover:text-white">
          <span>Explore</span>
          <span className="text-gold">→</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServiceCards() {
  return (
    <section
      id="services"
      data-testid={SERVICES.section}
      className="relative py-24 md:py-40 px-6 md:px-16 bg-ink-950"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
                What we design
              </span>
            </div>
            <h2 className="font-display text-white text-4xl md:text-6xl leading-[1] tracking-tight">
              Five scenes.
              <br />
              <span className="italic text-white/80">One unforgettable</span>
              <br />
              production.
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-sm md:text-base leading-relaxed">
            From the first spotlight to the last encore — every service is a
            scene in a larger story. Hover to step inside.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <TiltCard key={s.id} svc={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
