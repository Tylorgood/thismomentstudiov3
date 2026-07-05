import React from "react";
import { Mail, Instagram, Youtube } from "lucide-react";
import { FOOTER } from "@/constants/testIds";

export default function Footer() {
  return (
    <footer
      data-testid={FOOTER.section}
      className="relative bg-ink-950 border-t border-white/10 px-6 md:px-16 pt-20 pb-10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_16px_2px_rgba(212,175,55,0.7)]" />
              <span className="font-display italic text-white text-2xl">
                This Moment
              </span>
            </div>
            <p className="text-white/60 max-w-md text-sm leading-relaxed">
              Cinematic moments built to be remembered. Immersive experiences for
              artists, venues, creators, and unforgettable nights.
            </p>

            <a
              data-testid={FOOTER.email}
              href="mailto:Admin@thismoment.studio"
              className="mt-8 inline-flex items-center gap-3 text-white hover:text-gold transition-colors"
            >
              <Mail size={16} />
              <span className="text-sm tracking-wide">Admin@thismoment.studio</span>
            </a>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-gold mb-5">
              Scenes
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#enter-the-moment" className="hover:text-white">Enter the Moment</a></li>
              <li><a href="#services" className="hover:text-white">Live Shows</a></li>
              <li><a href="#services" className="hover:text-white">Private Events</a></li>
              <li><a href="#services" className="hover:text-white">Brand Experiences</a></li>
              <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
              <li><a href="#book" className="hover:text-white">Book the Studio</a></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-gold mb-5">
              Follow
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white inline-flex items-center gap-2">
                  <Instagram size={14} /> Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white inline-flex items-center gap-2">
                  <Youtube size={14} /> YouTube
                </a>
              </li>
              <li>
                <a
                  href="mailto:Admin@thismoment.studio"
                  className="hover:text-white inline-flex items-center gap-2"
                >
                  <Mail size={14} /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/10 text-[10px] tracking-[0.32em] uppercase text-white/40">
          <div>© {new Date().getFullYear()} This Moment Studio · All moments reserved</div>
          <div className="flex items-center gap-6">
            <a href="#" data-testid={FOOTER.privacy} className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <span>V3 · Immersive</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
