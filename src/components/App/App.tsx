import "./App.css";
import { Header } from "../Header/Header";
import { Hero } from "../Hero/Hero";
import { Projects } from "../Projects/Projects";
import { Skills } from "../Skills/Skills";

export default function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Skills />
      <Projects />
    </div>
  );
}
