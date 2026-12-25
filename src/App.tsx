import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contacts from './sections/Contacts';
import Footer from './components/Footer';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Experience from './sections/Experience';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects/>
        <Certifications/>
        <Education/>
        <Contacts/>
      </main>

      <Footer />
    </>
  );
}

export default App;