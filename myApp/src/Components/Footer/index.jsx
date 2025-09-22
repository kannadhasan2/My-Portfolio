import React from "react";
import "./index.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Kanna. All rights reserved.</p>
      <div className="social-links">
        <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="mailto:kanna@example.com">Email</a>
      </div>
    </footer>
  );
}

export default Footer;
