"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

const s = {
    opacity: 0 as number,
    transform: "translateY(20px)",
    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
};

const stackCategories = [
    { label: "Languages", key: "languages" as const },
    { label: "Frontend", key: "frontend" as const },
    { label: "Backend", key: "backend" as const },
    { label: "AI & Machine Learning", key: "ai" as const },
    { label: "Cloud & DevOps", key: "cloud" as const },
    { label: "Emerging Technologies", key: "emerging" as const },
];

export default function TechnologyContent() {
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
                            }, i * 60);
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
                                Technology Arsenal
                            </span>
                        </div>

                        <h1
                            className="anim text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-carbon mb-8"
                            style={s}
                        >
                            Modern engineering,
                            <br />
                            <span className="text-[#555]">built to last.</span>
                        </h1>

                        <p className="anim text-[#555] text-lg leading-relaxed max-w-2xl" style={s}>
                            Hackverse builds using industry-standard technologies and scalable
                            architecture. Every tool is chosen with intent — for performance,
                            security, and long-term maintainability.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tech Stack Grid */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-10" style={s}>
                        Our Technology Stack
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
                        {stackCategories.map((cat) => (
                            <div
                                key={cat.key}
                                className="anim bg-paper p-8 hover:bg-ivory transition-colors duration-200"
                                style={s}
                            >
                                <p className="font-mono text-xs tracking-widest uppercase text-[#888] mb-6">
                                    {cat.label}
                                </p>
                                <ul className="space-y-3">
                                    {siteConfig.techStack[cat.key].map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-center gap-3 text-sm text-carbon"
                                        >
                                            <span className="w-1.5 h-1.5 bg-[#bbb] rounded-full flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Build Process */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <div className="mb-16">
                        <div className="anim flex items-center gap-2 mb-6" style={s}>
                            <span className="h-px w-8 bg-[#999]" />
                            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                How We Build
                            </span>
                        </div>

                        <h2
                            className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon max-w-xl"
                            style={s}
                        >
                            Every product follows a strict philosophy.
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 mb-16">
                        {siteConfig.buildPhilosophy.map((step) => (
                            <div
                                key={step.step}
                                className="anim p-6 bg-ivory border border-border rounded-2xl"
                                style={s}
                            >
                                <div className="font-mono text-[2.5rem] font-thin text-[#e0e0e0] leading-none mb-4 select-none">
                                    {step.step}
                                </div>
                                <h3 className="text-sm font-semibold text-carbon mb-2 tracking-tight">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-[#777] leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Principles */}
                    <div className="anim border-t border-border pt-10" style={s}>
                        <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-6">
                            Core Engineering Principles
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Problem-first design",
                                "AI-native systems",
                                "Scalable architecture",
                                "Security-first engineering",
                                "Human-centered interfaces",
                                "Test-driven development",
                                "Documentation-led",
                                "Zero-trust security",
                            ].map((p) => (
                                <span
                                    key={p}
                                    className="px-4 py-2 border border-border bg-ivory rounded-full text-sm text-carbon"
                                >
                                    {p}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Emerging Tech */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight mb-6" style={s}>
                                Emerging Technologies
                            </h2>
                            <p className="anim text-[#aaa] leading-relaxed" style={s}>
                                Hackverse actively researches and integrates emerging technologies to
                                build future-ready platforms. We stay at the forefront of innovation
                                to ensure our systems are built for the next decade, not just the next year.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {[
                                {
                                    name: "Artificial Intelligence",
                                    desc: "RAG architectures, vector databases, embedding pipelines, and LLM orchestration.",
                                },
                                {
                                    name: "Blockchain",
                                    desc: "Smart contracts, decentralized systems, and trustless data infrastructure.",
                                },
                                {
                                    name: "Edge Computing",
                                    desc: "Distributed deployments for global performance and low-latency access.",
                                },
                                {
                                    name: "Automation",
                                    desc: "Intelligent workflow systems that reduce human overhead and increase throughput.",
                                },
                            ].map((item) => (
                                <div
                                    key={item.name}
                                    className="anim p-5 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                                    style={s}
                                >
                                    <h3 className="text-sm font-semibold text-paper mb-2">{item.name}</h3>
                                    <p className="text-sm text-[#777] leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <div className="max-w-xl">
                        <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-6" style={s}>
                            Interested in our engineering approach?
                        </h2>
                        <p className="anim text-[#555] leading-relaxed mb-8" style={s}>
                            We bring serious engineering to every project. Whether you need AI systems,
                            full-stack products, or scalable infrastructure — let us talk.
                        </p>
                        <div className="anim flex gap-3" style={s}>
                            <Link
                                href="/contact"
                                className="group inline-flex items-center gap-2 px-5 py-3 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-colors"
                            >
                                Start a conversation
                                <ArrowRight size={14} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 px-5 py-3 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
                            >
                                View products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
