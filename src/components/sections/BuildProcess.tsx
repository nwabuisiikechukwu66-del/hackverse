"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/config";

export default function BuildProcess() {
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
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-pad bg-ivory" ref={ref}>
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <div
            className="anim flex items-center gap-2 mb-6"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            <span className="h-px w-8 bg-[#999]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
              How We Build
            </span>
          </div>

          <h2
            className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon max-w-xl"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            Every product follows a strict philosophy.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {siteConfig.buildPhilosophy.map((step) => (
            <div
              key={step.step}
              className="anim p-6 bg-paper border border-border rounded-2xl"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div className="font-mono text-[2.5rem] font-thin text-[#e0e0e0] leading-none mb-4 select-none">
                {step.step}
              </div>
              <h3 className="text-sm font-semibold text-carbon mb-2 tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-[#777] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div
          className="anim border-t border-border pt-10"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
        >
          <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-6">
            Core Engineering Principles
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Problem-first design",
              "AI-native systems",
              "Scalable architecture",
              "Security-first engineering",
              "Human-centered interfaces",
              "Test-driven development",
              "Documentation-led",
              "Zero-trust security",
            ].map((p) => (
              <span
                key={p}
                className="px-4 py-2 border border-border bg-paper rounded-full text-sm text-carbon"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
