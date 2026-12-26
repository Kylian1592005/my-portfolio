import { useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  try {
    return window.localStorage.getItem("portfolio-theme") === "light"
      ? "light"
      : "dark";
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return "dark";
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }

  return (
    <div
      data-theme={theme === "dark" ? "portfolio" : "portfolio-light"}
      className="min-h-screen bg-base-100 text-base-content"
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
