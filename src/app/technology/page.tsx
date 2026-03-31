import type { Metadata } from "next";
import TechnologyContent from "./TechnologyContent";

export const metadata: Metadata = {
    title: "Technology",
    description:
        "Hackverse builds modern, scalable systems using industry-leading technologies. TypeScript, Python, Rust, React, Next.js, Node.js, and AI infrastructure.",
};

export default function TechnologyPage() {
    return <TechnologyContent />;
}
