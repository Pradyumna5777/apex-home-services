
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

function App() {
  return (
    <>
      <Helmet>
        <title>
          Apex Home Services | Professional Home Repair & Maintenance
        </title>

        <meta
          name="description"
          content="Explore professional plumbing, electrical, heating, cooling and home maintenance services with Apex Home Services."
        />

        <meta name="theme-color" content="#0b1830" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
      </Helmet>

      {/* Demo identification */}
      <div className="bg-[#2675ff] text-white text-center py-2 px-3 text-[10px] sm:text-xs font-bold tracking-wide">
        WEBSITE DESIGN CONCEPT · DEMONSTRATION ONLY
      </div>

      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <Process />
        <Projects />
        <Contact />
      </main>

      <Footer />

      <FloatingContact />
    </>
  );
}

export default App;
