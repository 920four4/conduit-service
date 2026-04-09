import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Process from "@/components/Process";
import Proof from "@/components/Proof";
import Deliverables from "@/components/Deliverables";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Problem />
      <Process />
      <Proof />
      <Deliverables />
      <Pricing />
      <FAQ />
      <Inquiry />
      <Footer />
    </main>
  );
}
