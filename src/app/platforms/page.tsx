import type { Metadata } from "next";
import ProductsOverviewClient from "../components/Products/ProductsOverviewClient";

export const metadata: Metadata = {
  title: "Platforms — TechSahayata",
  description:
    "Explore TechSahayata's collection of modular cloud platforms, Voice AI systems, Face Verification modules, and modern web interfaces.",
};

export default function ProductsPage() {
  return <ProductsOverviewClient />;
}
