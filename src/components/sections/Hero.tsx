"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll(".animate-on-enter");
            children.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center pt-16 pb-24 bg-paper"
      aria-label="Hero"
    >
      <div className="container-wide">
        <div className="max-w-5xl">
          {/* Label */}
          <div
            className="animate-on-enter inline-flex items-center gap-2 mb-10"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <span className="h-px w-8 bg-[#999]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
              Hackverse Software Solutions
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-on-enter text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-tight text-carbon text-balance mb-8"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            Engineering software
            <br />
            <span className="text-[#555]">that solves</span>
            <br />
            real problems.
          </h1>

          {/* Sub */}
          <p
            className="animate-on-enter text-[clamp(1rem,2vw,1.2rem)] text-[#555] max-w-xl leading-relaxed mb-12"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            We build AI-powered digital systems designed to solve real-world
            problems and expand human capability.
          </p>

          {/* CTAs */}
          <div
            className="animate-on-enter flex flex-col sm:flex-row gap-3"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-all duration-200"
            >
              Explore Our Work
              <ArrowRight
                size={14}
                strokeWidth={2}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a
              href="https://stellaai.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] hover:bg-soft-gray transition-all duration-200"
            >
              Discover Stella AI
              <ExternalLink size={14} strokeWidth={1.5} className="opacity-60" />
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-24 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded in Nigeria", sub: "Building for the world" },
            { label: "CAC Registered", sub: "Corporate Affairs Commission" },
            { label: "AI-Native Systems", sub: "Intelligence at the core" },
            { label: "Security-First", sub: "Built for enterprise scale" },
          ].map((item) => (
            <div key={item.label} className="animate-on-enter" style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
            }}>
              <p className="text-sm font-semibold text-carbon">{item.label}</p>
              <p className="text-xs text-[#888] mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
