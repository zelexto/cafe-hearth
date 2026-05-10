import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Zelexto Hearth Cafe",
  description:
    "Write to us about reservations, private events, press, or simply to say hello. We answer slowly, but always with care.",
};

export default function Page() {
  return <ContactPage />;
}
