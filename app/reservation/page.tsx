import type { Metadata } from "next";
import ReservationPage from "@/components/reservation/ReservationPage";

export const metadata: Metadata = {
  title: "Reservation — Zelexto Hearth Cafe",
  description:
    "Reserve a quiet corner at Zelexto. Choose a window seat for the morning or a candle table for the evening.",
};

export default function Page() {
  return <ReservationPage />;
}
