"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface AnimateOnScrollProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
    threshold?: number;
}

export default function AnimateOnScroll({
    children,
    className = "",
    staggerDelay = 100,
    threshold = 0.1,
}: AnimateOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const animElements = entry.target.querySelectorAll(".anim");
                        animElements.forEach((el, i) => {
                            setTimeout(() => {
                                (el as HTMLElement).style.opacity = "1";
                                (el as HTMLElement).style.transform = "translateY(0)";
                            }, i * staggerDelay);
                        });
                    }
                });
            },
            { threshold }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [staggerDelay, threshold]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

export function animStyle(): React.CSSProperties {
    return {
        opacity: 0,
        transform: "translateY(20px)",
        transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
    };
}
