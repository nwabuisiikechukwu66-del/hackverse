"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function StellaSection() {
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

  const stella = siteConfig.products[0];

  return (
    <section className="bg-carbon text-paper section-pad" ref={ref}>
      <div className="container-wide">
        {/* Top */}
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <div
              className="anim flex items-center gap-2 mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#555]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                Flagship Product
              </span>
            </div>

            <h2
              className="anim text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight mb-4"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Stella AI
            </h2>

            <p
              className="anim text-[#777] font-mono text-sm tracking-wide mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              The AI Learning Operating System
            </p>

            <p
              className="anim text-[#aaa] text-lg leading-relaxed mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {stella.description}
            </p>

            <a
              className="anim inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] hover:bg-graphite transition-all duration-200"
              href="https://stellaai.pro"
              target="_blank"
              rel="noopener noreferrer"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Explore Stella AI
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>

          {/* Right: terminal-style UI mockup */}
          <div
            className="anim"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            <div className="bg-graphite border border-[#2a2a2a] rounded-2xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2a2a2a]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                <span className="ml-3 font-mono text-xs text-[#555]">
                  stella.ai — lecture_intelligence
                </span>
              </div>

              {/* Content */}
              <div className="p-6 font-mono text-sm space-y-3">
                <div className="text-[#555]">
                  <span className="text-[#777]">$</span> stella analyze --input lecture.mp4
                </div>
                <div className="text-[#444] border-l-2 border-[#2a2a2a] pl-3 space-y-1">
                  <div>Processing audio...</div>
                  <div>Transcribing content...</div>
                  <div>Generating structure...</div>
                </div>
                <div className="text-[#666]">
                  <span className="text-[#555]">---</span> Output
                </div>
                <div className="space-y-1 text-[#777]">
                  <div>
                    <span className="text-[#555]">Notes</span> generated: 24 sections
                  </div>
                  <div>
                    <span className="text-[#555]">Flashcards</span> created: 47
                  </div>
                  <div>
                    <span className="text-[#555]">Exam questions</span>: 18
                  </div>
                  <div>
                    <span className="text-[#555]">Knowledge graph</span>: built
                  </div>
                </div>
                <div className="pt-2 text-[#444]">
                  <span className="text-[#666]">Ready.</span> Your learning system is live.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stella.features.map((feature) => (
            <div
              key={feature.name}
              className="anim p-5 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <h4 className="text-sm font-semibold text-paper mb-2">
                {feature.name}
              </h4>
              <p className="text-sm text-[#777] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
