import type { Metadata } from "next";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
    title: "Products",
    description:
        "Hackverse builds intelligent software platforms designed to solve complex problems. Explore Stella AI, Automation Systems, and AI Infrastructure.",
};

export default function ProductsPage() {
    return <ProductsContent />;
}
