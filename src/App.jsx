import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DiscoverSection from './components/DiscoverSection';
import SignatureSection from './components/SignatureSection';
import BuilderTeaserSection from './components/BuilderTeaserSection';
import OurStorySection from './components/OurStorySection';
import FindUsSection from './components/FindUsSection';
import DreamsSection from './components/DreamsSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F7F5] text-[#01020A]">
      <Navbar />
      <main>
        <HeroSection />
        <DiscoverSection />
        <SignatureSection />
        <BuilderTeaserSection />
        <OurStorySection />
        <FindUsSection />
        <DreamsSection />
      </main>
      <Footer />
    </div>
  );
}
