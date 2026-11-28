import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Services from "../components/Services.jsx";
import CaseStudies from "../components/CaseStudies.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import FloatingActions from "../components/FloatingActions.jsx";
import "../styles/sections.css";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <CaseStudies />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
