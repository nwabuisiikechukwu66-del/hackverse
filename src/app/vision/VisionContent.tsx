"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/config";

const s = {
    opacity: 0 as number,
    transform: "translateY(20px)",
    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
};

export default function VisionContent() {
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
                            }, i * 80);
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
                                The Future
                            </span>
                        </div>

                        <h1
                            className="anim text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-carbon mb-8"
                            style={s}
                        >
                            Building the next generation
                            <br />
                            <span className="text-[#555]">of intelligent software.</span>
                        </h1>

                        <p className="anim text-[#555] text-lg leading-relaxed max-w-2xl" style={s}>
                            Hackverse is evolving into a global technology company building
                            intelligent infrastructure across industries. Our long-term mission:
                            create software systems that augment human intelligence and expand
                            access to knowledge worldwide.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight mb-6" style={s}>
                                Our Mission
                            </h2>
                            <p className="anim text-[#aaa] text-lg leading-relaxed mb-6" style={s}>
                                Create software systems that amplify human intelligence and unlock
                                access to knowledge for millions of people around the world.
                            </p>
                            <p className="anim text-[#777] leading-relaxed" style={s}>
                                We believe that world-class technology can emerge from anywhere. Hackverse
                                is proof that powerful ideas and disciplined engineering can create global
                                impact regardless of geography.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {siteConfig.vision.map((item, i) => (
                                <div
                                    key={i}
                                    className="anim flex gap-4 items-start p-4 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                                    style={s}
                                >
                                    <span className="font-mono text-xs text-[#444] mt-0.5 flex-shrink-0">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <p className="text-sm text-[#aaa] leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5-Year Roadmap */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <div className="mb-12">
                        <div className="anim flex items-center gap-2 mb-6" style={s}>
                            <span className="h-px w-8 bg-[#999]" />
                            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                Strategic Roadmap
                            </span>
                        </div>
                        <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight text-carbon" style={s}>
                            5-Year Vision
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-5 gap-4">
                        {[
                            {
                                year: "Year 1",
                                title: "Foundation",
                                focus: "Launch Stella AI. Build stable infrastructure. Establish product-market fit.",
                                target: "10k — 50k users",
                            },
                            {
                                year: "Year 2",
                                title: "Expansion",
                                focus: "Expand Stella with mobile app, offline AI, and advanced exam engine.",
                                target: "100k+ users",
                            },
                            {
                                year: "Year 3",
                                title: "Diversification",
                                focus: "Launch second Hackverse product. AI research assistant or Knowledge OS.",
                                target: "New product line",
                            },
                            {
                                year: "Year 4",
                                title: "Ecosystem",
                                focus: "Build product ecosystem. Connect platforms. Cross-product intelligence.",
                                target: "Multi-product company",
                            },
                            {
                                year: "Year 5",
                                title: "Global Scale",
                                focus: "Global platform serving millions. VC funding or independent scale.",
                                target: "Millions of users",
                            },
                        ].map((milestone) => (
                            <div
                                key={milestone.year}
                                className="anim p-6 bg-paper border border-border rounded-2xl flex flex-col"
                                style={s}
                            >
                                <p className="font-mono text-xs text-[#888] mb-2">{milestone.year}</p>
                                <h3 className="text-base font-semibold text-carbon mb-3 tracking-tight">
                                    {milestone.title}
                                </h3>
                                <p className="text-sm text-[#777] leading-relaxed flex-1 mb-4">
                                    {milestone.focus}
                                </p>
                                <p className="text-xs font-mono text-[#aaa] pt-3 border-t border-border">
                                    {milestone.target}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Future Initiatives */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-10" style={s}>
                        Future Initiatives
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            {
                                name: "AI Education Platforms",
                                desc: "Platforms that democratize access to world-class education through artificial intelligence.",
                            },
                            {
                                name: "Knowledge Infrastructure",
                                desc: "Systems that structure, connect, and make human knowledge searchable and actionable.",
                            },
                            {
                                name: "Autonomous Learning Systems",
                                desc: "AI systems that adapt to individual learning patterns and optimize mastery.",
                            },
                            {
                                name: "AI Productivity Tools",
                                desc: "Tools that augment human capability and reduce cognitive overhead in daily work.",
                            },
                            {
                                name: "Blockchain Data Systems",
                                desc: "Trustless, secure data infrastructure for sensitive and critical information.",
                            },
                            {
                                name: "Developer AI Tools",
                                desc: "AI-powered tools that accelerate software development and reduce engineering complexity.",
                            },
                        ].map((item) => (
                            <div
                                key={item.name}
                                className="anim p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors"
                                style={s}
                            >
                                <h3 className="text-sm font-semibold text-carbon mb-2">{item.name}</h3>
                                <p className="text-sm text-[#777] leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Hierarchy */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight mb-10" style={s}>
                        Product Ecosystem Vision
                    </h2>

                    <div className="anim max-w-2xl" style={s}>
                        <div className="p-6 border border-[#1e1e1e] rounded-xl mb-4">
                            <p className="font-mono text-xs text-[#555] mb-2">Parent Company</p>
                            <p className="text-lg font-semibold">Hackverse Software Solutions</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 pl-6 border-l border-[#2a2a2a]">
                            {[
                                { name: "Stella AI", desc: "AI Learning Operating System" },
                                { name: "Knowledge Systems", desc: "AI knowledge search and retrieval" },
                                { name: "Developer AI Tools", desc: "Engineering productivity tools" },
                                { name: "Automation Platforms", desc: "Business workflow intelligence" },
                            ].map((product) => (
                                <div
                                    key={product.name}
                                    className="p-4 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                                >
                                    <p className="text-sm font-semibold text-paper">{product.name}</p>
                                    <p className="text-xs text-[#777] mt-1">{product.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide text-center">
                    <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight text-carbon mb-6" style={s}>
                        Build the future with us.
                    </h2>
                    <p className="anim text-[#555] max-w-lg mx-auto mb-8" style={s}>
                        Whether you want to partner with Hackverse, explore our products, or
                        simply learn more about our vision — we would like to connect.
                    </p>
                    <div className="anim flex flex-col sm:flex-row gap-3 justify-center" style={s}>
                        <a
                            href="https://stellaai.pro"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-colors"
                        >
                            Explore Stella AI
                            <ExternalLink size={14} strokeWidth={1.5} />
                        </a>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
                        >
                            Partner with Hackverse
                            <ArrowRight size={14} strokeWidth={2} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
