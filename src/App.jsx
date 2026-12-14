import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Journey from "./components/Journey.jsx";
import BugStory from "./components/BugStory.jsx";
import NextSteps from "./components/NextSteps.jsx";
import Coffee from "./components/Coffee.jsx";

export default function App() {
  return (
    <>
      <Navbar brand="SWE334" />
      <main>
        <Hero />
        <Journey />
        <BugStory />
        <NextSteps />
        <Coffee />
      </main>
      <footer className="site-footer">
        <p>© 2026 · SWE334 Интернэт програмчлал · СЭЗИС</p>
      </footer>
    </>
  );
}
