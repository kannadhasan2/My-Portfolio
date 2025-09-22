import React from "react";
import "./index.css";

export default function Home() {
  return (
    <div id="section-home" className="banner">
      <div className="banner-left">
        <h1 className="banner-heading">
          Hey, I am <span className="name-highlight">Kannadhasan</span>
        </h1>
        <p className="banner-subtitle">I am a Full Stack Developer.</p>
        <button className="contact-btn">Contact Me</button>
      </div>
      <div className="banner-right">
        <img
          src="https://res.cloudinary.com/dn6izpj6p/image/upload/v1756399491/image_x9xgx5.jpg"
          alt="profile"
          className="banner-image"
        />
      </div>
    </div>
  );
}
