import PageWrapper from "@/components/PageWrapper";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import UserTypeSection from "@/components/UserTypeSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <PageWrapper>
      <HeroSection />
      <UserTypeSection />
       <CTASection />
      <FAQSection />
    </PageWrapper>
  );
}
