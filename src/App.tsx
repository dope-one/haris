import { Ambient, ScrollProgress } from "./components/Ambient";
import { Cursor } from "./components/Cursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { TrustBar } from "./components/sections/TrustBar";
import { Problem } from "./components/sections/Problem";
import { Services } from "./components/sections/Services";
import { Statement } from "./components/sections/Statement";
import { Method } from "./components/sections/Method";
import { Results } from "./components/sections/Results";
import { Testimonials } from "./components/sections/Testimonials";
import { Faq } from "./components/sections/Faq";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";

export default function App() {
  return (
    <div className="noise relative min-h-screen">
      <ScrollProgress />
      <Ambient />
      <Cursor />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <TrustBar />
        <Problem />
        <Services />
        <Statement />
        <Method />
        <Results />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
