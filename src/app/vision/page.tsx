import type { Metadata } from "next";
import VisionContent from "./VisionContent";

export const metadata: Metadata = {
    title: "Vision",
    description:
        "Hackverse is building the next generation of intelligent software platforms. Our goal is to create systems that amplify human intelligence worldwide.",
};

export default function VisionPage() {
    return <VisionContent />;
}
