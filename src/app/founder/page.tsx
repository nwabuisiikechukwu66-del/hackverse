import type { Metadata } from "next";
import FounderContent from "./FounderContent";

export const metadata: Metadata = {
    title: "Founder",
    description:
        "Frank Kelechi Oge is the founder and lead architect of Hackverse Software Solutions, building intelligent software systems that expand human capability.",
};

export default function FounderPage() {
    return <FounderContent />;
}
