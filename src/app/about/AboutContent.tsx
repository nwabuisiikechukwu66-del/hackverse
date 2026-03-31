"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const anim = {
    opacity: 0 as number,
    transform: "translateY(20px)",
    transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
};

export default function AboutContent() {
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
            sections.forEach((s) => observer.observe(s));
        }
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={pageRef}>
            {/* Page Header */}
            <section className="observe-section pt-32 pb-20 bg-paper">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <div className="anim flex items-center gap-2 mb-8" style={anim}>
                            <span className="h-px w-8 bg-[#999]" />
                            <span className="font-mono text-xs tracking-widest uppercase text-[#888]">
                                About Hackverse
                            </span>
                        </div>

                        <h1
                            className="anim text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-tight text-carbon mb-8"
                            style={anim}
                        >
                            Built to solve.
                            <br />
                            <span className="text-[#555]">Designed to scale.</span>
                        </h1>

                        <p className="anim text-[#555] text-lg leading-relaxed max-w-2xl" style={anim}>
                            Hackverse Software Solutions is a technology company focused on building
                            intelligent digital infrastructure. Founded in Nigeria and built for a
                            global audience, Hackverse develops software platforms powered by artificial
                            intelligence, modern cloud infrastructure, and scalable system architecture.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Details */}
            <section className="observe-section section-pad bg-ivory">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-6" style={anim}>
                                What we do
                            </h2>
                            <p className="anim text-[#555] leading-relaxed mb-6" style={anim}>
                                Our work spans education technology, productivity tools, automation
                                systems, and intelligent knowledge platforms. We develop software systems
                                for education, productivity, automation, intelligence augmentation, and
                                enterprise solutions.
                            </p>
                            <p className="anim text-[#555] leading-relaxed" style={anim}>
                                Our products are designed to scale globally while solving problems
                                locally. Every system we build is rooted in a belief that software is
                                one of the most powerful tools humanity has ever created.
                            </p>
                        </div>

                        <div>
                            <h3 className="anim text-xs font-mono text-[#888] tracking-widest uppercase mb-6" style={anim}>
                                Domains
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    "Education Technology",
                                    "Productivity Tools",
                                    "Automation Systems",
                                    "Intelligence Augmentation",
                                    "Enterprise Solutions",
                                    "AI Infrastructure",
                                ].map((domain) => (
                                    <div
                                        key={domain}
                                        className="anim px-4 py-3 bg-paper border border-border rounded-xl"
                                        style={anim}
                                    >
                                        <p className="text-sm font-medium text-carbon">{domain}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="observe-section section-pad bg-carbon text-paper">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div>
                            <div className="anim flex items-center gap-2 mb-8" style={anim}>
                                <span className="h-px w-8 bg-[#555]" />
                                <span className="font-mono text-xs tracking-widest uppercase text-[#777]">
                                    Our Philosophy
                                </span>
                            </div>

                            <h2
                                className="anim text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-balance mb-8"
                                style={anim}
                            >
                                Software as a Solution.
                            </h2>

                            <div className="anim font-mono text-xs tracking-widest uppercase text-[#777] mb-3" style={anim}>
                                Core Belief
                            </div>

                            <p className="anim text-[#aaa] text-lg leading-relaxed mb-6" style={anim}>
                                Software is not just code.
                                <br />
                                Software is infrastructure for modern civilization.
                            </p>

                            <p className="anim text-[#aaa] leading-relaxed" style={anim}>
                                At Hackverse Software Solutions, we believe software should do more than
                                exist. It should solve meaningful problems. Our mission is to build
                                intelligent systems that simplify complexity, empower individuals, and
                                scale knowledge across the world.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <p className="anim text-[#aaa] leading-relaxed" style={anim}>
                                At Hackverse, we believe software should:
                            </p>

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
                                        style={anim}
                                    >
                                        <span className="font-mono text-xs text-[#555]">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-paper">{p}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="anim pt-6 border-t border-[#2a2a2a]" style={anim}>
                                <p className="text-[#777] text-sm mb-4">We combine:</p>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        "Artificial Intelligence",
                                        "Cloud Infrastructure",
                                        "Blockchain",
                                        "Intelligent Interfaces",
                                    ].map((t) => (
                                        <span
                                            key={t}
                                            className="px-3 py-1.5 border border-[#2a2a2a] rounded-lg text-xs text-[#aaa] font-mono"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-[#aaa] text-sm mt-4">
                                    to create systems that are secure, scalable, and impactful.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Corporate Info */}
            <section className="observe-section section-pad bg-paper">
                <div className="container-wide">
                    <div className="max-w-2xl">
                        <h2 className="anim text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-tight text-carbon mb-8" style={anim}>
                            Corporate Information
                        </h2>

                        <div className="space-y-6">
                            <div className="anim p-6 border border-border rounded-xl" style={anim}>
                                <p className="text-xs font-mono text-[#888] mb-2 tracking-widest uppercase">
                                    Registration
                                </p>
                                <p className="text-sm text-carbon font-medium">
                                    Hackverse Software Solutions
                                </p>
                                <p className="text-sm text-[#555] mt-1">
                                    Registered with the Corporate Affairs Commission (CAC), Nigeria.
                                </p>
                            </div>

                            <div className="anim p-6 border border-border rounded-xl" style={anim}>
                                <p className="text-xs font-mono text-[#888] mb-2 tracking-widest uppercase">
                                    Global Expansion
                                </p>
                                <p className="text-sm text-[#555]">
                                    Global expansion currently in progress with plans for international
                                    incorporation (Delaware / UK).
                                </p>
                            </div>

                            <div className="anim p-6 border border-border rounded-xl" style={anim}>
                                <p className="text-xs font-mono text-[#888] mb-2 tracking-widest uppercase">
                                    Mission
                                </p>
                                <p className="text-sm text-[#555]">
                                    Build powerful software systems that solve real problems. Create
                                    software systems that augment human intelligence and expand access to
                                    knowledge worldwide.
                                </p>
                            </div>
                        </div>

                        <div className="anim mt-10 flex gap-3" style={anim}>
                            <Link
                                href="/products"
                                className="group inline-flex items-center gap-2 px-5 py-3 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-colors"
                            >
                                See our products
                                <ArrowRight size={14} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                            <Link
                                href="/founder"
                                className="inline-flex items-center gap-2 px-5 py-3 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
                            >
                                Meet the founder
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
