import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/About";
// import ThesisSection from "@/components/landing/ThesisSection";
import AIAgentsSection from "@/components/landing/AIAgentsSection";
import TransparencySection from "@/components/landing/TransparencySection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      {/* <ThesisSection /> */}
      <AIAgentsSection />
      <TransparencySection />
      <CTASection />
      <Footer />
    </main>
  );
}
