import React from "react";
import "../css/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-title">EduLearn</h3>
        <p className="footer-text">
          Empowering students with knowledge and skills for a brighter future.
        </p>

        <ul className="footer-links">
          <li><a href="/about">About Us</a></li>
          <li><a href="/courses">Courses</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy">Privacy Policy</a></li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} EduLearn. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
