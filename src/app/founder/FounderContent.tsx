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

export default function FounderContent() {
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
                    <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
                        {/* Left */}
                        <div>
                            <div className="anim flex items-center gap-2 mb-8" style={s}>
                                <span className="h-px w-8 bg-[#999]" />
                                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                    Founder
                                </span>
                            </div>

                            {/* Avatar */}
                            <div
                                className="anim w-24 h-24 bg-soft-gray border border-border rounded-2xl mb-6 flex items-center justify-center"
                                style={s}
                            >
                                <span className="font-mono text-2xl font-semibold text-[#888]">FO</span>
                            </div>

                            <h1
                                className="anim text-3xl font-semibold tracking-tight text-carbon mb-2"
                                style={s}
                            >
                                {siteConfig.founder.name}
                            </h1>

                            <p className="anim text-sm text-[#777] mb-6" style={s}>
                                {siteConfig.founder.title}
                            </p>

                            <a
                                href={siteConfig.founder.site}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="anim inline-flex items-center gap-1.5 text-sm font-medium text-carbon hover:text-[#555] transition-colors"
                                style={s}
                            >
                                frankoge.com
                                <ArrowUpRight size={13} strokeWidth={2} />
                            </a>
                        </div>

                        {/* Right */}
                        <div className="space-y-8">
                            <p className="anim text-[#555] text-lg leading-relaxed" style={s}>
                                {siteConfig.founder.bio}
                            </p>

                            <p className="anim text-[#555] leading-relaxed" style={s}>
                                Through Hackverse Software Solutions, Frank is building technologies
                                designed to democratize knowledge, automate complex workflows, and
                                create scalable digital infrastructure for the future. His focus is
                                on creating systems that make advanced technology accessible to people
                                who need it most.
                            </p>

                            {/* Expertise Tags */}
                            <div className="anim" style={s}>
                                <p className="text-xs font-mono text-[#888] tracking-widest uppercase mb-4">
                                    Areas of Expertise
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {siteConfig.founder.expertise.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 border border-border bg-ivory rounded-lg text-xs text-[#555]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Quote */}
                            <div className="anim border-l-2 border-[#ddd] pl-6" style={s}>
                                <p className="text-[#777] italic leading-relaxed">
                                    &ldquo;Software is one of the most powerful tools humanity has ever
                                    created. Our mission is to build intelligent systems that simplify
                                    complexity, empower individuals, and scale knowledge across the
                                    world.&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What Drives Frank */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight mb-6" style={s}>
                                Building with conviction.
                            </h2>
                            <p className="anim text-[#aaa] leading-relaxed mb-6" style={s}>
                                Every serious tech company is driven by a founder who believes
                                deeply in the problem they are solving. Frank started Hackverse
                                with a clear vision: software should solve real problems, not
                                just exist.
                            </p>
                            <p className="anim text-[#777] leading-relaxed" style={s}>
                                That belief — Software as a Solution — is the foundation of
                                everything Hackverse builds. From Stella AI to future products,
                                every system starts with a real problem and ends with a
                                solution that scales.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {[
                                {
                                    label: "Philosophy",
                                    value: "Software as a Solution",
                                },
                                {
                                    label: "Focus",
                                    value: "AI-powered education and knowledge systems",
                                },
                                {
                                    label: "Flagship Product",
                                    value: "Stella AI — The AI Learning Operating System",
                                },
                                {
                                    label: "Mission",
                                    value: "Democratize knowledge through intelligent software",
                                },
                                {
                                    label: "Location",
                                    value: "Nigeria — building for the world",
                                },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="anim p-4 border border-[#1e1e1e] rounded-xl"
                                    style={s}
                                >
                                    <p className="font-mono text-xs text-[#555] mb-1">{item.label}</p>
                                    <p className="text-sm text-[#aaa]">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Connect */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <div className="max-w-xl">
                        <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-6" style={s}>
                            Connect with Frank
                        </h2>
                        <p className="anim text-[#555] leading-relaxed mb-8" style={s}>
                            Frank is open to conversations about technology, AI, education,
                            and building impactful software. Reach out through the links below.
                        </p>

                        <div className="space-y-3">
                            <div className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors" style={s}>
                                <div>
                                    <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                                        Personal Website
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
                                <a href="https://frankoge.com" target="_blank" rel="noopener noreferrer" aria-label="Visit frankoge.com">
                                    <ArrowUpRight size={16} strokeWidth={1.5} className="text-[#aaa] hover:text-carbon transition-colors" />
                                </a>
                            </div>

                            <div className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors" style={s}>
                                <div>
                                    <p className="text-xs font-mono text-[#888] mb-1 tracking-widest uppercase">
                                        Company Email
                                    </p>
                                    <a
                                        href="mailto:contact@hackversesoftwaresolutions.com"
                                        className="text-carbon font-medium hover:text-[#555] transition-colors"
                                    >
                                        contact@hackversesoftwaresolutions.com
                                    </a>
                                </div>
                                <a href="mailto:contact@hackversesoftwaresolutions.com" aria-label="Send email">
                                    <ArrowUpRight size={16} strokeWidth={1.5} className="text-[#aaa] hover:text-carbon transition-colors" />
                                </a>
                            </div>
                        </div>

                        <div className="anim mt-10 flex gap-3" style={s}>
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 px-5 py-3 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-colors"
                            >
                                About Hackverse
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 px-5 py-3 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
                            >
                                View products
                                <ArrowRight size={14} strokeWidth={2} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
