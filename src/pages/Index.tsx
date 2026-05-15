import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Solution } from "@/components/landing/Solution";
import { Metrics } from "@/components/landing/Metrics";
import { Cases } from "@/components/landing/Cases";
import { Process } from "@/components/landing/Process";
import { Differentiators } from "@/components/landing/Differentiators";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Metrics />
        <Cases />
        <Process />
        <Differentiators />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
