"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Products() {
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
    <section id="products" className="section-pad bg-ivory" ref={ref}>
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <div
            className="anim flex items-center gap-2 mb-6"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            <span className="h-px w-8 bg-[#999]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
              Products & Platforms
            </span>
          </div>

          <h2
            className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon max-w-xl"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
          >
            Intelligent platforms built to solve complex problems.
          </h2>
        </div>

        {/* Product cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {siteConfig.products.map((product, i) => (
            <div
              key={product.id}
              className="anim group relative p-6 bg-paper border border-border rounded-2xl hover:border-[#ccc] transition-all duration-300 flex flex-col"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
            >
              {/* Label */}
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-[#888] tracking-widest uppercase">
                  {product.label}
                </span>
                {product.url && (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg hover:bg-soft-gray transition-colors"
                    aria-label={`Visit ${product.name}`}
                  >
                    <ArrowUpRight size={14} strokeWidth={1.5} className="text-[#888]" />
                  </a>
                )}
              </div>

              {/* Index */}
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

              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-carbon hover:text-[#555] transition-colors"
                >
                  Visit {product.name}
                  <ArrowUpRight size={12} strokeWidth={2} />
                </a>
              )}

              {!product.url && (
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono text-[#aaa]">
                  In development
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
