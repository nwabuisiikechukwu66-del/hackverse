"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/config";

export default function Vision() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll(".anim");
            children.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="vision" className="section-pad bg-carbon text-paper" ref={ref}>
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <div
              className="anim flex items-center gap-2 mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#555]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                The Future
              </span>
            </div>

            <h2
              className="anim text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Building the next generation of intelligent software.
            </h2>

            <p
              className="anim text-[#aaa] leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Hackverse is evolving into a global technology company building
              intelligent infrastructure across industries. Our long-term
              mission: create software systems that augment human intelligence
              and expand access to knowledge worldwide.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-3">
            {siteConfig.vision.map((item, i) => (
              <div
                key={i}
                className="anim flex gap-4 items-start p-4 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
              >
                <span className="font-mono text-xs text-[#444] mt-0.5 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-[#aaa] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="mt-20 pt-12 border-t border-[#1a1a1a]">
          <p
            className="anim font-mono text-xs tracking-widest uppercase text-[#555] mb-8"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            5-Year Roadmap
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { year: "Year 1", focus: "Launch Stella AI. Build stable infrastructure. 10k–50k users." },
              { year: "Year 2", focus: "Expand Stella. Mobile, offline AI, advanced exam engine. 100k+ users." },
              { year: "Year 3", focus: "Launch second Hackverse product. AI research assistant or Knowledge OS." },
              { year: "Year 4", focus: "Build product ecosystem. Connect platforms. Cross-product intelligence." },
              { year: "Year 5", focus: "Global platform. Millions of users. VC funding or independent scale." },
            ].map((milestone) => (
              <div
                key={milestone.year}
                className="anim p-4 border border-[#1e1e1e] rounded-xl"
                style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
              >
                <p className="font-mono text-xs text-[#555] mb-2">{milestone.year}</p>
                <p className="text-xs text-[#777] leading-relaxed">{milestone.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
