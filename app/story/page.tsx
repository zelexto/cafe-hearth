import type { Metadata } from "next";
import StoryPage from "@/components/story/StoryPage";

export const metadata: Metadata = {
  title: "Our Story — Zelexto Hearth Cafe",
  description:
    "How a small idea about slow living became a neighbourhood hearth — the philosophy, the people, and the small rituals behind Zelexto.",
};

export default function Page() {
  return <StoryPage />;
}
