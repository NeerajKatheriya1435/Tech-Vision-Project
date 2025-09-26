import React from "react";
import "../css/footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-section">
          <h3 className="footer-title">Tech-Vision Technology</h3>
          <p className="footer-text">
            Empowering students with knowledge and skills for a brighter future.
          </p>
          <p className="footer-address">
            Rampur Garden, Bareilly, Uttar Pradesh, India
          </p>
          <p>Email: <a className="contact-info-footer" href="mailto:info@techvision.com">info@techvision.com</a></p>
          <p>Phone: <a className="contact-info-footer" href="tel:8939166661">+91 89391 66661</a></p>

          <div className="footer-socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/student-corner">Student Corner</a></li>
          </ul>
        </div>

        {/* Technologies Offered */}
        <div className="footer-section">
          <h4>Technologies Offered</h4>
          <ul>
            <li>Software Development</li>
            <li>Electronic Design Automation</li>
            <li>Industrial Automation</li>
            <li>IT Infrastructure Management</li>
            <li>Data Science</li>
            <li>Machine Learning</li>
          </ul>
        </div>

        {/* Trending Courses */}
        <div className="footer-section">
          <h4>Trending Courses</h4>
          <ul>
            <li>Generative AI & Prompt Engineering</li>
            <li>Artificial Intelligence & Machine Learning</li>
            <li>Data Analytics (Excel, SQL, Python, Power BI)</li>
            <li>Cybersecurity & Ethical Hacking</li>
            <li>Full-Stack Web Development (MERN / MEAN)</li>
            <li>Software Development with Python / Java</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copy */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Tech-Vision Technology. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
