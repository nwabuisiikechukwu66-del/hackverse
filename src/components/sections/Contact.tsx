"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section-pad bg-paper" ref={ref}>
      <div className="container-wide">
        <div className="max-w-2xl">
          <div
            className="anim flex items-center gap-2 mb-8"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            <span className="h-px w-8 bg-[#999]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
              Contact
            </span>
          </div>

          <h2
            className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon mb-6"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            Build the future with us.
          </h2>

          <p
            className="anim text-[#555] leading-relaxed mb-10"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            Whether you want to partner with Hackverse, invest in what we're
            building, or simply explore what's possible — we'd like to hear
            from you.
          </p>

          <div className="space-y-4">
            <div
              className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div>
                <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                  General Inquiries
                </p>
                <a
                  href="mailto:contact@hackversesoftwaresolutions.com"
                  className="text-carbon font-medium hover:text-[#555] transition-colors"
                >
                  contact@hackversesoftwaresolutions.com
                </a>
              </div>
              <a
                href="mailto:contact@hackversesoftwaresolutions.com"
                aria-label="Send email"
              >
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#aaa] group-hover:text-carbon transition-colors"
                />
              </a>
            </div>

            <div
              className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div>
                <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                  Founder
                </p>
                <a
                  href="https://frankoge.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-carbon font-medium hover:text-[#555] transition-colors"
                >
                  frankoge.com
                </a>
              </div>
              <a
                href="https://frankoge.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit founder site"
              >
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#aaa] group-hover:text-carbon transition-colors"
                />
              </a>
            </div>

            <div
              className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div>
                <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                  Stella AI
                </p>
                <a
                  href="https://stellaai.pro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-carbon font-medium hover:text-[#555] transition-colors"
                >
                  stellaai.pro
                </a>
              </div>
              <a
                href="https://stellaai.pro"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Stella AI"
              >
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#aaa] group-hover:text-carbon transition-colors"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
