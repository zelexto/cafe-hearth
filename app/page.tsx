import Hero from "@/components/home/Hero";
import SignatureExperience from "@/components/home/SignatureExperience";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import AtmosphereGallery from "@/components/home/AtmosphereGallery";
import CustomerMoments from "@/components/home/CustomerMoments";
import ReservationCTA from "@/components/home/ReservationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureExperience />
      <FeaturedMenu />
      <AtmosphereGallery />
      <CustomerMoments />
      <ReservationCTA />
    </>
  );
}
