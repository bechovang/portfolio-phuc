import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { OtherProjects } from "@/components/other-projects"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AnimatedGradient } from "@/components/animated-gradient"
import { AnimatedBackground } from "@/components/animated-background"
import { FloatingParticles } from "@/components/floating-particles"

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnimatedGradient />
      <AnimatedBackground />
      <FloatingParticles />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FeaturedProjects />
      <OtherProjects />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
