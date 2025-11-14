import BeyondEmptyLegsSection from "@/components/BeyondEmptyLegsSection";
import ContactUs from "@/components/ContactUs";
import HeroSection from "@/components/HeroSection";
import QuestionSection from "@/components/QuestionSection";
import SearchEmptyLegs from "@/components/SearchEmptyLegs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SearchEmptyLegs />
      <QuestionSection />
      <BeyondEmptyLegsSection />
      <ContactUs />
    </>
  );
}
