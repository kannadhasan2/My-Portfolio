import React from "react";
import "./index.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a className="navbar-brand-name" href="#">K.</a>
      <div className="navbar-links">
        <a href="#section-home">Home</a>
        <a href="#sectionaboutme">About me</a>
        <a href="#section-my-projects">Projects</a>
        <a href="#section-my-skills">Skills</a>
        <a href="#section-testimonials">Testimonial</a>
      </div>
    </nav>
  );
}
