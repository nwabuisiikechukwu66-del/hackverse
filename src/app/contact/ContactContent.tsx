"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/config";

const s = {
    opacity: 0 as number,
    transform: "translateY(20px)",
    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
};

export default function ContactContent() {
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
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <div className="anim flex items-center gap-2 mb-8" style={s}>
                                <span className="h-px w-8 bg-[#999]" />
                                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                    Contact
                                </span>
                            </div>

                            <h1
                                className="anim text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-carbon mb-6"
                                style={s}
                            >
                                Build the future
                                <br />
                                <span className="text-[#555]">with us.</span>
                            </h1>

                            <p className="anim text-[#555] text-lg leading-relaxed" style={s}>
                                Whether you want to partner with Hackverse, invest in what we
                                are building, or simply explore what is possible — we would
                                like to hear from you.
                            </p>
                        </div>

                        {/* Contact Cards */}
                        <div className="space-y-4 md:pt-16">
                            <div
                                className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
                                style={s}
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
                                <a href="mailto:contact@hackversesoftwaresolutions.com" aria-label="Send email">
                                    <ArrowUpRight
                                        size={16}
                                        strokeWidth={1.5}
                                        className="text-[#aaa] group-hover:text-carbon transition-colors"
                                    />
                                </a>
                            </div>

                            <div
                                className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
                                style={s}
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
                                <a href="https://frankoge.com" target="_blank" rel="noopener noreferrer" aria-label="Visit founder site">
                                    <ArrowUpRight
                                        size={16}
                                        strokeWidth={1.5}
                                        className="text-[#aaa] group-hover:text-carbon transition-colors"
                                    />
                                </a>
                            </div>

                            <div
                                className="anim flex items-center justify-between p-5 border border-border rounded-xl hover:border-[#ccc] transition-colors group"
                                style={s}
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
                                <a href="https://stellaai.pro" target="_blank" rel="noopener noreferrer" aria-label="Visit Stella AI">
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

            {/* Services / Partnership */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <div className="mb-16 grid md:grid-cols-2 gap-12">
                        <div>
                            <div className="anim flex items-center gap-2 mb-6" style={s}>
                                <span className="h-px w-8 bg-[#999]" />
                                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                    Work With Hackverse
                                </span>
                            </div>

                            <h2
                                className="anim text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold tracking-tight text-carbon"
                                style={s}
                            >
                                Build powerful software with us.
                            </h2>
                        </div>

                        <p className="anim text-[#555] leading-relaxed self-end" style={s}>
                            We collaborate with startups, founders, and organizations to build
                            powerful software solutions. From AI systems to full-stack products,
                            Hackverse brings serious engineering to every engagement.
                        </p>
                    </div>

                    {/* Service Cards */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {siteConfig.services.map((service) => (
                            <div
                                key={service.title}
                                className="anim p-6 bg-paper border border-border rounded-xl hover:border-[#ccc] transition-colors"
                                style={s}
                            >
                                <h3 className="text-sm font-semibold text-carbon mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-[#777] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide text-center">
                    <h2 className="anim text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight mb-6" style={s}>
                        Ready to start building?
                    </h2>
                    <p className="anim text-[#777] max-w-lg mx-auto mb-10 leading-relaxed" style={s}>
                        Whether you need AI systems, full-stack product engineering, or
                        scalable infrastructure — Hackverse delivers serious engineering
                        at every level.
                    </p>
                    <div className="anim flex flex-col sm:flex-row gap-3 justify-center" style={s}>
                        <a
                            href="mailto:contact@hackversesoftwaresolutions.com"
                            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-paper text-carbon text-sm font-medium rounded-xl hover:bg-ivory transition-colors"
                        >
                            Start a Conversation
                            <ArrowRight size={14} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform" />
                        </a>
                        <a
                            href="https://stellaai.pro"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] transition-colors"
                        >
                            Explore Stella AI
                            <ExternalLink size={14} strokeWidth={1.5} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
