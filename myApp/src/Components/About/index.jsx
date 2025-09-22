import React from "react";
import "./index.css";

function About() {
  return (
    <section id="sectionaboutme" className="about">
      <div className="about-left">
        <img
          src="https://res.cloudinary.com/dn6izpj6p/image/upload/v1756399648/image_maca52.jpg"
          alt="about"
        />
      </div>
      <div className="about-right">
        <h2>Facts</h2>
        <h1>About me</h1>
        <p>
          My name is Kannadhasan, and I am currently looking for a job in
          Frontend Development. I have 6 months of experience working as a
          Frontend Developer.
        </p>
        <p>
          I am a dedicated person with a family of four. I enjoy reading,
          which strengthens my skills and perspective.
        </p>
      </div>
    </section>
  );
}

export default About;
