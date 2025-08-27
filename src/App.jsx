import About from "./components/About";
import Certificates from "./components/Certificate";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Project";

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <Projects />
        <Certificates />
        <About />
        <Contact />
      </main>
      <footer>
        <div className="container">© <span id="y"></span> Arijit • Built with ❤️ • <a href="#home">Back to top</a></div>
    </footer>
    </>
  );
}

export default App;
