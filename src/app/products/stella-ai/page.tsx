import type { Metadata } from "next";
import StellaContent from "./StellaContent";

export const metadata: Metadata = {
    title: "Stella AI — The AI Learning Operating System",
    description:
        "Stella AI transforms lectures, documents, and knowledge sources into intelligent learning systems. AI-generated notes, flashcards, exams, and knowledge graphs.",
};

export default function StellaAIPage() {
    return <StellaContent />;
}
