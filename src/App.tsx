import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import DataFlow from "./components/DataFlow";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <DataFlow />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
