import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { StudioSection } from "@/components/StudioSection";
import { GallerySection } from "@/components/GallerySection";
import { CourseSection } from "@/components/CourseSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="conteudo-principal">
        <HeroSection />
        <AboutSection />
        <StudioSection />
        <GallerySection />
        <CourseSection />
      </main>
      <ContactFooter />
    </>
  );
}
