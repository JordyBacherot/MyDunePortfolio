import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SandwormTrail from "@/components/SandwormTrail";
import CyberBikeTrail from "@/components/CyberBikeTrail";
import { Separator } from "@/components/ui/separator";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { UniverseProvider, useUniverse } from "@/contexts/UniverseContext";

// Tout est chargé d'emblée (~13 ko gzip pour les sections et les effets, déjà importés statiquement par Skills) :
// le texte est dans le HTML pré-rendu et le client le remplace sans passer par un indicateur de chargement.


function MainContent() {
  const { universe } = useUniverse();
  
  return (
    <Layout>
      <Hero />
      <Separator className="my-12 bg-theme-glow/10" />

      {/* Global Sandworm/Bike Container for Mobile */}
      <div className="relative w-full">
        {/* Mobile Vertical Effect - Visible only on mobile and tablet */}
        <div className="absolute inset-0 z-0 hidden max-lg:block pointer-events-none overflow-hidden">
          {universe === 'dune' ? (
            <SandwormTrail variant="mobile-vertical" />
          ) : (
            <CyberBikeTrail variant="mobile-vertical" />
          )}
        </div>

        <Experience />
        <Separator className="my-12 bg-theme-glow/10" />

        <Skills />
        <Separator className="my-12 bg-theme-glow/10" />

        <Projects />
        <Separator className="my-12 bg-theme-glow/10" />

        <Contact />
      </div>
    </Layout>
  );
}

function App() {
  return (
    <UniverseProvider>
      <LanguageProvider>
        <MainContent />
      </LanguageProvider>
    </UniverseProvider>
  )
}

export default App
