import { profile } from "../../data/profile";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="home">
      <p className="hero__greeting">Hi, I'm</p>
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__title">{profile.title}</p>
      <p className="hero__bio">{profile.blurb}</p>
      <div className="hero__buttons">
        <a className="hero__button hero__button--primary" href="#projects">
          View projects
        </a>
        <a className="hero__button" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  );
}
