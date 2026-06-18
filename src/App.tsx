import { useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import { Loader } from './components/layout/Loader';
import { Navbar, BackToTop } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Contact } from './components/sections/Contact';

function AppContent() {
  useEffect(() => {
    const saved = localStorage.getItem('locale');
    document.documentElement.lang = saved === 'en' ? 'en' : 'vi';
  }, []);

  return (
    <>
      <Loader />
      <Navbar />
      <BackToTop />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
