import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomePage from './components/HomePage';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Pages
import About from './pages/About';
import Career from './pages/Career';
import JobDetails from './pages/JobDetails';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

// Home Component — Hero stays untouched, all other sections via HomePage
const Home = () => (
  <main>
    <Hero />
    <HomePage />
  </main>
);

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Intersection Observer for Smooth Scroll Animations
  useEffect(() => {
    if (loading) return;

    window.scrollTo(0, 0);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Small delay to ensure DOM has updated after route change
    const timeout = setTimeout(() => {
      const elements = document.querySelectorAll('.reveal, .reveal-right');
      elements.forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeout);
      const elements = document.querySelectorAll('.reveal, .reveal-right');
      elements.forEach(el => observer.unobserve(el));
    };
  }, [loading, location.pathname]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Opacity transition for the main application layer */}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.8s ease' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/career" element={<Career />} />
          <Route path="/career/:id" element={<JobDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
        <FAQ />
        <Footer />
      </div>
    </>
  );
}

export default App;
