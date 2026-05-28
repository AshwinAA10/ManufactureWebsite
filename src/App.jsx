import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Machinery from "./components/Machinery";
import Industries from "./components/Industries";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-navy font-body text-frost">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Machinery />
        <Industries />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
