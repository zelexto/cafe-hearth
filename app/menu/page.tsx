import type { Metadata } from "next";
import MenuExperience from "@/components/menu/MenuExperience";

export const metadata: Metadata = {
  title: "Menu — Zelexto Hearth Cafe",
  description:
    "Slow brewed coffee, hand-folded pastries, garden breakfasts and quiet desserts — chosen with intention, served with care.",
};

export default function MenuPage() {
  return <MenuExperience />;
}
