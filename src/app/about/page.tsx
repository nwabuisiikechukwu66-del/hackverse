import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
    title: "About",
    description:
        "Hackverse Software Solutions is a technology company focused on building AI-powered digital infrastructure. Founded in Nigeria, building for the world.",
};

export default function AboutPage() {
    return <AboutContent />;
}
