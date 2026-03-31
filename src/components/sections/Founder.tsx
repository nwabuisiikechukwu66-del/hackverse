"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Founder() {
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
    <section id="founder" className="section-pad bg-paper" ref={ref}>
      <div className="container-wide">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left */}
          <div>
            <div
              className="anim flex items-center gap-2 mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#999]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                Founder
              </span>
            </div>

            {/* Avatar placeholder */}
            <div
              className="anim w-20 h-20 bg-soft-gray border border-border rounded-2xl mb-6 flex items-center justify-center"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="font-mono text-xl font-semibold text-[#888]">FO</span>
            </div>

            <h2
              className="anim text-2xl font-semibold tracking-tight text-carbon mb-1"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {siteConfig.founder.name}
            </h2>

            <p
              className="anim text-sm text-[#777] mb-6"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {siteConfig.founder.title}
            </p>

            <a
              href={siteConfig.founder.site}
              target="_blank"
              rel="noopener noreferrer"
              className="anim inline-flex items-center gap-1.5 text-sm font-medium text-carbon hover:text-[#555] transition-colors"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              frankoge.com
              <ArrowUpRight size={13} strokeWidth={2} />
            </a>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <p
              className="anim text-[#555] text-lg leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {siteConfig.founder.bio}
            </p>

            {/* Tags */}
            <div
              className="anim flex flex-wrap gap-2"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {[
                "Software Architecture",
                "AI Systems",
                "Product Engineering",
                "EdTech",
                "Systems Design",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 border border-border bg-ivory rounded-lg text-xs text-[#555]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Quote */}
            <div
              className="anim border-l-2 border-[#ddd] pl-6"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <p className="text-[#777] italic leading-relaxed">
                "Software is one of the most powerful tools humanity has ever
                created. Our mission is to build intelligent systems that
                simplify complexity, empower individuals, and scale knowledge
                across the world."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
