import React from "react";
import "./index.css";

function Projects() {
  return (
    <section id="section-my-projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        <div className="project-card">
          <h3>E-Commerce App</h3>
          <p>
            A React-based online shopping platform with cart functionality,
            product filtering, and responsive design.
          </p>
        </div>
        <div className="project-card">
          <h3>Job Finder</h3>
          <p>
            A job search application with advanced filtering, optimized React
            performance, and a clean UI.
          </p>
        </div>
        <div className="project-card">
          <h3>Video Streaming App</h3>
          <p>
            A Netflix-style UI for streaming and browsing videos, built with
            React and modern CSS effects.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
