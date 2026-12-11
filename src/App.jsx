import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Photography from './components/Photography';
import Design from './components/Design';
import Theatre from './components/Theatre';
import Publications from './components/Publications';
import Documents from './components/Documents';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Photography />
        <Design />
        <Theatre />
        <Publications />
        <Documents />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
