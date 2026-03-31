"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function Partnership() {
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

  const services = [
    {
      title: "AI System Development",
      description:
        "End-to-end AI product engineering from architecture to deployment.",
    },
    {
      title: "Full-Stack Product Engineering",
      description:
        "Complete software systems built with modern frameworks and scalable infrastructure.",
    },
    {
      title: "Automation Platforms",
      description:
        "Intelligent workflow automation for businesses and organizations.",
    },
    {
      title: "API Architecture",
      description:
        "Robust, documented, and scalable API systems designed for developer teams.",
    },
    {
      title: "Startup MVP Development",
      description:
        "Fast, focused product development to get from idea to market.",
    },
    {
      title: "AI Infrastructure",
      description:
        "RAG systems, vector pipelines, and embedding infrastructure for production AI.",
    },
  ];

  return (
    <section id="partnership" className="section-pad bg-ivory" ref={ref}>
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 grid md:grid-cols-2 gap-12">
          <div>
            <div
              className="anim flex items-center gap-2 mb-6"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span className="h-px w-8 bg-[#999]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                Work With Hackverse
              </span>
            </div>

            <h2
              className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              Build powerful software with us.
            </h2>
          </div>

          <p
            className="anim text-[#555] leading-relaxed self-end"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            We collaborate with startups, founders, and organizations to build
            powerful software solutions. From AI systems to full-stack products,
            Hackverse brings serious engineering to every engagement.
          </p>
        </div>

        {/* Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {services.map((service) => (
            <div
              key={service.title}
              className="anim p-5 bg-paper border border-border rounded-xl hover:border-[#ccc] transition-colors"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              <h3 className="text-sm font-semibold text-carbon mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-[#777] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="anim flex flex-col sm:flex-row gap-3"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
        >
          <a
            href="mailto:contact@hackversesoftwaresolutions.com"
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-all duration-200"
          >
            Start a Conversation
            <ArrowRight size={14} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://stellaai.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] hover:bg-soft-gray transition-all duration-200"
          >
            Explore Stella AI
          </a>
        </div>
      </div>
    </section>
  );
}
