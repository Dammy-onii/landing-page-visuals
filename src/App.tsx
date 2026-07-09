import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Residential from './components/Residential';
import CurrentProjects from './components/CurrentProjects';
import Land from './components/Land';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <CursorFollower />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Residential />
        <CurrentProjects />
        <Land />
      </main>
      <Footer />
    </div>
  );
}

export default App;
