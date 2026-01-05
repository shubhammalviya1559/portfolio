import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Contact from './Components/Contact';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import InteractiveBackground from './Components/Background3D';
import './index.css';

function App() {
  return (
    <div className="App">
      {/* 🔥 Interactive Mouse Background */}
      <InteractiveBackground />

      {/* Website Content */}
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
