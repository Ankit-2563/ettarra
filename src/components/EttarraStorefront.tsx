import { Preloader } from "./Preloader";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { Navbar } from "./Navbar";
import { OpeningFilmScene } from "./OpeningFilmScene";
import { RitualScene } from "./RitualScene";
import { AboutSection } from "./AboutSection";
import { CollectionScene } from "./CollectionScene";
import { ProofBandSection } from "./ProofBandSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { QuickViewProvider } from "@/context/QuickViewContext";

export function EttarraStorefront() {
  return (
    <QuickViewProvider>
      <Preloader />
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        <OpeningFilmScene />
        <RitualScene />
        <ProofBandSection />
        <AboutSection />
        <CollectionScene />
        <ContactSection />
      </main>
      <Footer />
    </QuickViewProvider>
  );
}
