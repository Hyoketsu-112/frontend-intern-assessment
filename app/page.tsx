import { ConsultantSection } from "@/components/ConsultantSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LearningManagementSection } from "@/components/LearningManagementSection";
import { ManagementSection } from "@/components/ManagementSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TrainingProgramsSection } from "@/components/TrainingProgramsSection";
import { TransformationSection } from "@/components/TransformationSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <HeroSection />
        <LearningManagementSection />
        <TrainingProgramsSection />
        <ManagementSection />
        <TransformationSection />
        <ConsultantSection />
        <CtaSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
