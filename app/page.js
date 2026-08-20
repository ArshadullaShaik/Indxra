import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Premise from "./components/Premise";
import Industries from "./components/Industries";
import Solutions from "./components/Solutions";
import ProductConsole from "./components/ProductConsole";
import Process from "./components/Process";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Premise />
      <Industries />
      <Solutions />
      <ProductConsole />
      <Process />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
