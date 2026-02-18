import HeroSection from './components/sections/HeroSection';
import PriceHighlightSection from './components/sections/PriceHighlightSection';
import MenuSection from './components/sections/MenuSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <PriceHighlightSection />
        <MenuSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
