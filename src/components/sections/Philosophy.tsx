"use client";

import { useEffect, useRef } from "react";

export default function Philosophy() {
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

  const principles = [
    "Solve meaningful problems",
    "Scale human intelligence",
    "Democratize access to knowledge",
    "Increase efficiency across industries",
  ];

  return (
    <section id="philosophy" className="bg-carbon text-paper section-pad" ref={ref}>
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div
              className="anim flex items-center gap-2 mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#555]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                Our Philosophy
              </span>
            </div>

            <h2
              className="anim text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-balance mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Software as a Solution.
            </h2>

            <div
              className="anim font-mono text-xs tracking-widest uppercase text-[#777] mb-3"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Core Belief
            </div>

            <p
              className="anim text-[#aaa] text-lg leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Software is not just code.
              <br />
              Software is infrastructure for modern civilization.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <p
              className="anim text-[#aaa] leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              At Hackverse, we believe software should:
            </p>

            <ul className="space-y-3">
              {principles.map((p, i) => (
                <li
                  key={p}
                  className="anim flex items-center gap-3"
                  style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
                >
                  <span className="font-mono text-xs text-[#555]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-paper">{p}</span>
                </li>
              ))}
            </ul>

            <div
              className="anim pt-6 border-t border-[#2a2a2a]"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <p className="text-[#777] text-sm mb-4">We combine:</p>
              <div className="flex flex-wrap gap-2">
                {["Artificial Intelligence", "Cloud Infrastructure", "Blockchain", "Intelligent Interfaces"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 border border-[#2a2a2a] rounded-lg text-xs text-[#aaa] font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-[#aaa] text-sm mt-4">
                to create systems that are secure, scalable, and impactful.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
