"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/config";

const stackCategories = [
  { label: "Languages", key: "languages" as const },
  { label: "Frontend", key: "frontend" as const },
  { label: "Backend", key: "backend" as const },
  { label: "AI", key: "ai" as const },
  { label: "Cloud & DevOps", key: "cloud" as const },
  { label: "Emerging", key: "emerging" as const },
];

export default function Technology() {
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
              }, i * 60);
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
    <section id="technology" className="section-pad bg-paper" ref={ref}>
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <div
            className="anim flex items-center gap-2 mb-6"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            <span className="h-px w-8 bg-[#999]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
              Technology Arsenal
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <h2
              className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Modern engineering,
              <br />
              built to last.
            </h2>
            <p
              className="anim text-[#555] leading-relaxed self-end"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Hackverse builds using industry-standard technologies and
              scalable architecture. Every tool is chosen with intent — for
              performance, security, and long-term maintainability.
            </p>
          </div>
        </div>

        {/* Stack grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {stackCategories.map((cat) => (
            <div
              key={cat.key}
              className="anim bg-paper p-6 hover:bg-ivory transition-colors duration-200"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <p className="font-mono text-xs tracking-widest uppercase text-[#888] mb-4">
                {cat.label}
              </p>
              <ul className="space-y-2">
                {siteConfig.techStack[cat.key].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-carbon"
                  >
                    <span className="w-1 h-1 bg-[#aaa] rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
