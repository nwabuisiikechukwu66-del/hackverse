"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-pad bg-paper" ref={ref}>
      <div className="container-wide">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16">
          {/* Left */}
          <div>
            <div
              className="anim flex items-center gap-2 mb-8"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#999]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                About
              </span>
            </div>

            <h2
              className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold leading-[1.15] tracking-tight text-carbon"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Built to solve.
              <br />
              Designed to scale.
            </h2>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <p
              className="anim text-[#555] text-lg leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Hackverse Software Solutions is a technology company focused on
              building intelligent digital infrastructure. Founded in Nigeria and
              built for a global audience, Hackverse develops software platforms
              powered by artificial intelligence, modern cloud infrastructure,
              and scalable system architecture.
            </p>

            <p
              className="anim text-[#555] leading-relaxed"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Our work spans education technology, productivity tools,
              automation systems, and intelligent knowledge platforms. We develop
              software systems for education, productivity, automation,
              intelligence augmentation, and enterprise solutions. Our products
              are designed to scale globally while solving problems locally.
            </p>

            {/* Domains */}
            <div
              className="anim grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {[
                "Education Technology",
                "Productivity Tools",
                "Automation Systems",
                "Intelligence Augmentation",
                "Enterprise Solutions",
                "AI Infrastructure",
              ].map((domain) => (
                <div
                  key={domain}
                  className="px-3 py-2.5 bg-ivory border border-border rounded-lg"
                >
                  <p className="text-xs font-medium text-carbon">{domain}</p>
                </div>
              ))}
            </div>

            {/* Registration */}
            <div
              className="anim pt-4 border-t border-border flex items-start gap-4"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div>
                <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                  Registration
                </p>
                <p className="text-sm text-carbon font-medium">
                  Hackverse Software Solutions
                </p>
                <p className="text-sm text-[#555]">
                  Registered with the Corporate Affairs Commission (CAC),
                  Nigeria.
                </p>
                <p className="text-sm text-[#888] mt-1">
                  Global expansion in progress — Delaware / UK incorporation
                  planned.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
