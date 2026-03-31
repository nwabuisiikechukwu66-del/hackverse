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

export default function StellaContent() {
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

    const stella = siteConfig.products[0];

    return (
        <div ref={pageRef}>
            {/* Hero */}
            <section className="observe-section pt-32 pb-20 bg-paper">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div>
                            <div className="anim flex items-center gap-2 mb-8" style={s}>
                                <span className="h-px w-8 bg-[#999]" />
                                <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                    Flagship Product
                                </span>
                            </div>

                            <h1
                                className="anim text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight text-carbon mb-4"
                                style={s}
                            >
                                Stella AI
                            </h1>

                            <p className="anim text-[#777] font-mono text-sm tracking-wide mb-8" style={s}>
                                The AI Learning Operating System
                            </p>

                            <p className="anim text-[#555] text-lg leading-relaxed mb-8" style={s}>
                                Stella AI transforms lectures, PDFs, and knowledge sources into
                                intelligent learning systems. It records, analyzes, expands, and
                                structures information into AI Notes, Flashcards, Exams, Summaries,
                                and Knowledge graphs.
                            </p>

                            <p className="anim text-[#555] leading-relaxed mb-10" style={s}>
                                The result is a personal learning operating system powered by AI.
                                By combining artificial intelligence with modern learning science,
                                Stella enables students to capture, organize, and master information
                                faster than traditional methods.
                            </p>

                            <div className="anim flex flex-col sm:flex-row gap-3" style={s}>
                                <a
                                    href="https://stellaai.pro"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-all duration-200"
                                >
                                    Explore Stella AI
                                    <ExternalLink size={14} strokeWidth={1.5} />
                                </a>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
                                >
                                    Partner with us
                                </Link>
                            </div>
                        </div>

                        {/* Terminal mockup */}
                        <div className="anim" style={s}>
                            <div className="bg-carbon border border-[#2a2a2a] rounded-2xl overflow-hidden">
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
                                        <div>Processing audio stream...</div>
                                        <div>Transcribing content...</div>
                                        <div>Building knowledge graph...</div>
                                        <div>Generating study materials...</div>
                                    </div>
                                    <div className="text-[#666]">
                                        <span className="text-[#555]">---</span> Output
                                    </div>
                                    <div className="space-y-1 text-[#777]">
                                        <div><span className="text-[#555]">Notes</span> generated: 24 sections</div>
                                        <div><span className="text-[#555]">Flashcards</span> created: 47</div>
                                        <div><span className="text-[#555]">Exam questions</span>: 18</div>
                                        <div><span className="text-[#555]">Knowledge graph</span>: built</div>
                                        <div><span className="text-[#555]">Study plan</span>: generated</div>
                                    </div>
                                    <div className="pt-2 text-[#444]">
                                        <span className="text-[#666]">Ready.</span> Your learning system is live.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Capabilities */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <div className="mb-12">
                        <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight mb-4" style={s}>
                            Key Capabilities
                        </h2>
                        <p className="anim text-[#777] max-w-xl" style={s}>
                            Every feature is designed to transform the way students interact with knowledge.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stella.features.map((feature, i) => (
                            <div
                                key={feature.name}
                                className="anim p-6 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors"
                                style={s}
                            >
                                <span className="font-mono text-xs text-[#444] mb-3 block">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="text-base font-semibold text-paper mb-3">
                                    {feature.name}
                                </h3>
                                <p className="text-sm text-[#777] leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}

                        {/* Additional capability */}
                        <div className="anim p-6 border border-[#1e1e1e] rounded-xl hover:border-[#2f2f2f] transition-colors" style={s}>
                            <span className="font-mono text-xs text-[#444] mb-3 block">06</span>
                            <h3 className="text-base font-semibold text-paper mb-3">
                                AI Tutor
                            </h3>
                            <p className="text-sm text-[#777] leading-relaxed">
                                Real-time AI tutoring that understands your learning context and adapts
                                to your pace and knowledge gaps.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-tight text-carbon mb-12" style={s}>
                        How Stella AI Works
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            {
                                step: "01",
                                title: "Upload",
                                description: "Upload lectures, PDFs, or any knowledge source to Stella.",
                            },
                            {
                                step: "02",
                                title: "Analyze",
                                description: "AI processes and structures the content into knowledge graphs.",
                            },
                            {
                                step: "03",
                                title: "Generate",
                                description: "Automatically create notes, flashcards, and exam questions.",
                            },
                            {
                                step: "04",
                                title: "Master",
                                description: "Study with adaptive AI that learns your strengths and weaknesses.",
                            },
                        ].map((item) => (
                            <div
                                key={item.step}
                                className="anim p-6 bg-paper border border-border rounded-2xl"
                                style={s}
                            >
                                <div className="font-mono text-[2.5rem] font-thin text-[#e0e0e0] leading-none mb-4 select-none">
                                    {item.step}
                                </div>
                                <h3 className="text-sm font-semibold text-carbon mb-2 tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-[#777] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Stella Produces */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-10" style={s}>
                        What Stella AI Produces
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { name: "AI Notes", desc: "Structured, comprehensive notes generated from any source material." },
                            { name: "Flashcards", desc: "Intelligent flashcards with spaced repetition scheduling." },
                            { name: "Exams", desc: "AI-generated exams with adaptive difficulty and analytics." },
                            { name: "Summaries", desc: "Concise summaries that capture key concepts and relationships." },
                            { name: "Knowledge Graphs", desc: "Visual maps connecting concepts across your entire learning history." },
                            { name: "Study Plans", desc: "Personalized study schedules based on your learning patterns." },
                        ].map((item) => (
                            <div
                                key={item.name}
                                className="anim p-5 border border-border rounded-xl"
                                style={s}
                            >
                                <h3 className="text-sm font-semibold text-carbon mb-2">{item.name}</h3>
                                <p className="text-sm text-[#777] leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide text-center">
                    <h2 className="anim text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight mb-6" style={s}>
                        Start learning smarter.
                    </h2>
                    <p className="anim text-[#777] max-w-lg mx-auto mb-10 leading-relaxed" style={s}>
                        Stella AI is transforming how students interact with knowledge. Upload your
                        first lecture and experience intelligent learning.
                    </p>
                    <div className="anim flex flex-col sm:flex-row gap-3 justify-center" style={s}>
                        <a
                            href="https://stellaai.pro"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-paper text-carbon text-sm font-medium rounded-xl hover:bg-ivory transition-colors"
                        >
                            Explore Stella AI
                            <ExternalLink size={14} strokeWidth={1.5} />
                        </a>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2a2a2a] text-paper text-sm font-medium rounded-xl hover:border-[#444] transition-colors"
                        >
                            View all products
                            <ArrowRight size={14} strokeWidth={2} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
