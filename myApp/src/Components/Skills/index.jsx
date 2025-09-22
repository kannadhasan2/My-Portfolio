import React from "react";
import "./index.css";

const skills = [
  { name: "HTML", img: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/portfolio-skills-html-img.png" },
  { name: "CSS", img: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/portfolio-skills-css-img.png" },
  { name: "Bootstrap", img: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/portfolio-skills-bootstrap-img.png" },
  { name: "JS", img: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/portfolio-skills-js-img.png" },
  { name: "Python", img: "https://carstenknoch.com/wp-content/uploads/2020/02/pythonlogo.png" },
  { name: "C", img: "https://wallpapercave.com/wp/wp4521293.png" }
];

function Skills() {
  return (
    <section id="section-my-skills" className="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((s, i) => (
          <div key={i} className="skill-card">
            <img src={s.img} alt={s.name} />
            <h3>{s.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
