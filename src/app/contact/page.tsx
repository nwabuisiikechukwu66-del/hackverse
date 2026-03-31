import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Partner with Hackverse Software Solutions. AI system development, full-stack engineering, automation platforms, and startup MVP development.",
};

export default function ContactPage() {
    return <ContactContent />;
}
