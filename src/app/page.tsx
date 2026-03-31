"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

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
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    if (sectionsRef.current) {
      const sections = sectionsRef.current.querySelectorAll(".observe-section");
      sections.forEach((s) => observer.observe(s));
    }
    return () => observer.disconnect();
  }, []);

  const stella = siteConfig.products[0];

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        ref={containerRef}
        className="min-h-screen flex flex-col justify-center pt-16 pb-24 bg-paper"
        aria-label="Hero"
      >
        <div className="container-wide">
          <div className="max-w-5xl">
            <div
              className="anim inline-flex items-center gap-2 mb-10"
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

            <h1
              className="anim text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-tight text-carbon text-balance mb-8"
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

            <p
              className="anim text-[clamp(1rem,2vw,1.2rem)] text-[#555] max-w-xl leading-relaxed mb-12"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              We build AI-powered digital systems designed to solve real-world
              problems and expand human capability.
            </p>

            <div
              className="anim flex flex-col sm:flex-row gap-3"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-all duration-200"
              >
                Explore Our Work
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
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

          {/* Trust strip */}
          <div className="mt-24 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Founded in Nigeria", sub: "Building for the world" },
              { label: "CAC Registered", sub: "Corporate Affairs Commission" },
              { label: "AI-Native Systems", sub: "Intelligence at the core" },
              { label: "Security-First", sub: "Built for enterprise scale" },
            ].map((item) => (
              <div
                key={item.label}
                className="anim"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <p className="text-sm font-semibold text-carbon">{item.label}</p>
                <p className="text-xs text-[#888] mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div ref={sectionsRef}>
        {/* ===== PHILOSOPHY PREVIEW ===== */}
        <section className="observe-section bg-carbon text-paper section-pad">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <div
                  className="anim flex items-center gap-2 mb-8"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <span className="h-px w-8 bg-[#555]" />
                  <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                    Our Philosophy
                  </span>
                </div>

                <h2
                  className="anim text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-balance mb-8"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  Software as a Solution.
                </h2>

                <p
                  className="anim text-[#aaa] text-lg leading-relaxed"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  Software should not exist just to exist. It should solve real problems.
                  At Hackverse, we build systems that transform complexity into simple
                  digital tools that people can rely on every day.
                </p>
              </div>

              <div className="space-y-6">
                <ul className="space-y-3">
                  {[
                    "Solve meaningful problems",
                    "Scale human intelligence",
                    "Democratize access to knowledge",
                    "Increase efficiency across industries",
                  ].map((p, i) => (
                    <li
                      key={p}
                      className="anim flex items-center gap-3"
                      style={{
                        opacity: 0,
                        transform: "translateY(20px)",
                        transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                      }}
                    >
                      <span className="font-mono text-xs text-[#555]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-paper">{p}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="anim pt-4"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#aaa] hover:text-paper transition-colors"
                  >
                    Read more about our philosophy
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRODUCTS PREVIEW ===== */}
        <section className="observe-section section-pad bg-ivory">
          <div className="container-wide">
            <div className="mb-16">
              <div
                className="anim flex items-center gap-2 mb-6"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <span className="h-px w-8 bg-[#999]" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                  Products & Platforms
                </span>
              </div>

              <h2
                className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon max-w-xl"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                Intelligent platforms built to solve complex problems.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {siteConfig.products.map((product, i) => (
                <div
                  key={product.id}
                  className="anim group relative p-6 bg-paper border border-border rounded-2xl hover:border-[#ccc] transition-all duration-300 flex flex-col"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-[#888] tracking-widest uppercase">
                      {product.label}
                    </span>
                  </div>

                  <div className="font-mono text-[3rem] font-thin text-[#e5e5e5] leading-none mb-4 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <h3 className="text-xl font-semibold text-carbon tracking-tight mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#777] italic mb-4">{product.tagline}</p>
                  <p className="text-sm text-[#555] leading-relaxed flex-1">
                    {product.description}
                  </p>

                  {product.href && (
                    <Link
                      href={product.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-carbon hover:text-[#555] transition-colors"
                    >
                      Learn more
                      <ArrowRight size={12} strokeWidth={2} />
                    </Link>
                  )}

                  {!product.href && (
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono text-[#aaa]">
                      In development
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div
              className="anim mt-10"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-medium text-carbon hover:text-[#555] transition-colors"
              >
                View all products
                <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </section>

        {/* ===== STELLA AI HIGHLIGHT ===== */}
        <section className="observe-section bg-carbon text-paper section-pad">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-16 mb-16">
              <div>
                <div
                  className="anim flex items-center gap-2 mb-8"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <span className="h-px w-8 bg-[#555]" />
                  <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                    Flagship Product
                  </span>
                </div>

                <h2
                  className="anim text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight mb-4"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  Stella AI
                </h2>

                <p
                  className="anim text-[#777] font-mono text-sm tracking-wide mb-8"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  The AI Learning Operating System
                </p>

                <p
                  className="anim text-[#aaa] text-lg leading-relaxed mb-8"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  {stella.description}
                </p>

                <div
                  className="anim flex flex-col sm:flex-row gap-3"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <Link
                    href="/products/stella-ai"
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] hover:bg-graphite transition-all duration-200"
                  >
                    Learn More
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                  <a
                    href="https://stellaai.pro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-[#aaa] text-sm font-medium rounded-xl hover:border-[#444] hover:text-paper transition-all duration-200"
                  >
                    Visit stellaai.pro
                    <ExternalLink size={14} strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              {/* Terminal mockup */}
              <div
                className="anim"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <div className="bg-graphite border border-[#2a2a2a] rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2a2a2a]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3a]" />
                    <span className="ml-3 font-mono text-xs text-[#555]">
                      stella.ai — lecture_intelligence
                    </span>
                  </div>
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
                      <div><span className="text-[#555]">Notes</span> generated: 24 sections</div>
                      <div><span className="text-[#555]">Flashcards</span> created: 47</div>
                      <div><span className="text-[#555]">Exam questions</span>: 18</div>
                      <div><span className="text-[#555]">Knowledge graph</span>: built</div>
                    </div>
                    <div className="pt-2 text-[#444]">
                      <span className="text-[#666]">Ready.</span> Your learning system is live.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stella features grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stella.features.map((feature) => (
                <div
                  key={feature.name}
                  className="anim p-5 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                  style={{
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                  }}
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

        {/* ===== TECH STRIP ===== */}
        <section className="observe-section section-pad bg-paper">
          <div className="container-wide">
            <div className="mb-12">
              <div
                className="anim flex items-center gap-2 mb-6"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <span className="h-px w-8 bg-[#999]" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                  Technology
                </span>
              </div>
              <h2
                className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                Modern engineering, built to last.
              </h2>
            </div>

            <div
              className="anim flex flex-wrap gap-2 mb-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              {[
                ...siteConfig.techStack.languages,
                ...siteConfig.techStack.frontend.slice(0, 4),
                ...siteConfig.techStack.backend.slice(0, 3),
                ...siteConfig.techStack.ai.slice(0, 2),
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 border border-border rounded-lg text-xs text-[#555] font-mono bg-ivory"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              href="/technology"
              className="anim inline-flex items-center gap-2 text-sm font-medium text-carbon hover:text-[#555] transition-colors"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              View full technology stack
              <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="observe-section section-pad bg-carbon text-paper">
          <div className="container-wide text-center">
            <h2
              className="anim text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight mb-6"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              Build the future with Hackverse.
            </h2>
            <p
              className="anim text-[#777] max-w-lg mx-auto mb-10 leading-relaxed"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              Whether you want to explore our products, partner with us, or simply learn
              more about what we are building — we would like to hear from you.
            </p>
            <div
              className="anim flex flex-col sm:flex-row gap-3 justify-center"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <a
                href="https://stellaai.pro"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-paper text-carbon text-sm font-medium rounded-xl hover:bg-ivory transition-all duration-200"
              >
                Explore Stella AI
                <ExternalLink size={14} strokeWidth={1.5} />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] hover:bg-graphite transition-all duration-200"
              >
                Partner With Hackverse
                <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
