import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Portfolio from "./components/Portfolio";
import Estimator from "./components/Estimator";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * App.jsx — Root component for Aura Living.
 *
 * Section order:
 *   1. Navbar        (fixed overlay)
 *   2. Hero          (#home)
 *   3. Categories    (#categories)
 *   4. Portfolio     (#portfolio)
 *   5. Estimator     (#estimator)
 *   6. About         (#about)
 *   7. Testimonials  (#testimonials)
 *   8. Contact       (#contact)
 *   9. Footer
 */
export default function App() {
  return (
    <div className="bg-stone-950 font-sans text-cream-100 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Portfolio />
        <Estimator />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
