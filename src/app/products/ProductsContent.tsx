"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

const s = {
    opacity: 0 as number,
    transform: "translateY(20px)",
    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
};

export default function ProductsContent() {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const els = entry.target.querySelectorAll(".anim");
                        els.forEach((el, i) => {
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
        if (pageRef.current) {
            const sections = pageRef.current.querySelectorAll(".observe-section");
            sections.forEach((sec) => observer.observe(sec));
        }
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={pageRef}>
            {/* Header */}
            <section className="observe-section pt-32 pb-20 bg-paper">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <div className="anim flex items-center gap-2 mb-8" style={s}>
                            <span className="h-px w-8 bg-[#999]" />
                            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                Products & Platforms
                            </span>
                        </div>

                        <h1
                            className="anim text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-carbon mb-8"
                            style={s}
                        >
                            Intelligent platforms built to solve complex problems.
                        </h1>

                        <p className="anim text-[#555] text-lg leading-relaxed max-w-2xl" style={s}>
                            Hackverse builds software platforms designed to solve complex problems.
                            Our systems combine AI, modern software engineering, and scalable
                            infrastructure to deliver powerful digital experiences.
                        </p>
                    </div>
                </div>
            </section>

            {/* Product Cards */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <div className="grid lg:grid-cols-3 gap-6">
                        {siteConfig.products.map((product, i) => (
                            <div
                                key={product.id}
                                className="anim group relative bg-paper border border-border rounded-2xl hover:border-[#ccc] transition-all duration-300 flex flex-col overflow-hidden"
                                style={s}
                            >
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center justify-between mb-6">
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

                                    <div className="font-mono text-[4rem] font-thin text-[#e5e5e5] leading-none mb-6 select-none">
                                        {String(i + 1).padStart(2, "0")}
                                    </div>

                                    <h2 className="text-2xl font-semibold text-carbon tracking-tight mb-2">
                                        {product.name}
                                    </h2>
                                    <p className="text-sm text-[#777] italic mb-4">{product.tagline}</p>
                                    <p className="text-sm text-[#555] leading-relaxed flex-1">
                                        {product.description}
                                    </p>

                                    <div className="mt-8 pt-6 border-t border-border flex items-center gap-4">
                                        {product.href && (
                                            <Link
                                                href={product.href}
                                                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-carbon hover:text-[#555] transition-colors"
                                            >
                                                Learn more
                                                <ArrowRight size={13} strokeWidth={2} className="group-hover/link:translate-x-0.5 transition-transform" />
                                            </Link>
                                        )}
                                        {product.url && (
                                            <a
                                                href={product.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-sm text-[#888] hover:text-carbon transition-colors"
                                            >
                                                Visit site
                                                <ArrowUpRight size={12} strokeWidth={1.5} />
                                            </a>
                                        )}
                                        {!product.href && !product.url && (
                                            <span className="text-xs font-mono text-[#aaa]">In development</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Section */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-10" style={s}>
                        Portfolio
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="anim" style={s}>
                            <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-4">
                                Products
                            </p>
                            <div className="space-y-3">
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">Stella AI</p>
                                    <p className="text-xs text-[#777] mt-1">AI Learning Operating System</p>
                                </div>
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">Automation Systems</p>
                                    <p className="text-xs text-[#777] mt-1">Intelligent workflow platform</p>
                                </div>
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">AI Infrastructure</p>
                                    <p className="text-xs text-[#777] mt-1">Developer-grade AI platforms</p>
                                </div>
                            </div>
                        </div>

                        <div className="anim" style={s}>
                            <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-4">
                                Tools
                            </p>
                            <div className="space-y-3">
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">Internal Tools</p>
                                    <p className="text-xs text-[#777] mt-1">Hackverse automation systems</p>
                                </div>
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">Developer Utilities</p>
                                    <p className="text-xs text-[#777] mt-1">Engineering productivity tools</p>
                                </div>
                            </div>
                        </div>

                        <div className="anim" style={s}>
                            <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-4">
                                Research & Experiments
                            </p>
                            <div className="space-y-3">
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">AI Prototypes</p>
                                    <p className="text-xs text-[#777] mt-1">Experimental AI systems</p>
                                </div>
                                <div className="p-4 border border-border rounded-xl">
                                    <p className="text-sm font-medium text-carbon">Knowledge Systems</p>
                                    <p className="text-xs text-[#777] mt-1">Research into knowledge graphs</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide text-center">
                    <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight mb-6" style={s}>
                        Ready to explore what we have built?
                    </h2>
                    <p className="anim text-[#777] max-w-md mx-auto mb-8" style={s}>
                        Stella AI is live and helping students learn faster with artificial intelligence.
                    </p>
                    <div className="anim flex flex-col sm:flex-row gap-3 justify-center" style={s}>
                        <Link
                            href="/products/stella-ai"
                            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-paper text-carbon text-sm font-medium rounded-xl hover:bg-ivory transition-colors"
                        >
                            Explore Stella AI
                            <ArrowRight size={14} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] transition-colors"
                        >
                            Partner with us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
