import React from "react";
import "../css/header.css";
import { Link } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const courses = [
  {
    category: "Programming",
    items: [
      "C Programming",
      "C++ Programming",
      "PHP Programming",
      "Java Programming",
      "Advance Java Programming",
      "Python Programming",
    ],
  },
  {
    category: "Software Development",
    items: [
      "React.js / Angular.js / Vue.js",
      "Web Design & Development",
      "Data Structures (Java,C++)",
      "Full Stack Developement - MERN/MEAN",
      "Full Stack Developement - Java",
      "Full Stack Developement - Python",
      "ASP.net with C#",
    ],
  },
  {
    category: "Special Programs",
    items: [
      "Machine Learning",
      "Data Science",
      "Artifitial Intelligence",
      "Data Analytics - Power BI / Tableau",
      "Cyber Security",
      "DevOps Full Course",
      "Cloud Computing",
      "Robotics",
    ],
  },
  {
    category: "Creative Courses",
    items: [
      "UI / UX Design",
      "Graphic Desgning",
      "VFX & Video Editing",
      "2d & 3d Animation",
      "Digital Marketing",
    ],
  },
  {
    category: "Other Programs",
    items: [
      "Advance Excel",
      "Tally Prime",
      "Software Testing",
      "Mobile App Developement",
      "Ethical Hacking",
      "BlockChain Developement",
      "Internet of Things (IoT)",
      "Aptitude and Reasoning",
    ],
  },

  {
    category: "Employability Skills Development Program",
    items: [
      "Office Aumation (MS Word, Excel, Powerpoint)",
      "Professional Communication",
      "English Speaking",
      "Personality Developement",
    ],
  }
];

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">

        {/* Always use absolute path for logo (public/images/...) */}
        <div className="logo-container">
          <Link to="/">
            <img
              src="/images/techvisionLogo.jpg"
              alt="TechVision Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>

            {/* Dropdown Menu for Courses */}
            <li className="dropdown">
              <Link to="/courses">Courses</Link>
              <ul className="dropdown-menu">
                {courses.map((cat, idx) => (
                  <li key={idx} className="submenu">
                    <span>{cat.category}</span>
                    <ul className="submenu-items">
                      {cat.items.map((course, i) => (
                        <li key={i} >
                          <Link
                            to={`/courses/${encodeURIComponent(cat.category)}`}
                          >
                            {course}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </li>

            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/blog">Blogs</Link></li>
          </ul>
        </nav>

        {/* Login Button */}
        {/* <div className="email-box"><span>&#9993;</span>: in.techvision@gmail.com &nbsp;&nbsp;&nbsp;&nbsp;☎: (+8542976543)</div> */}

        <div className="email-box">
          <div className="contact-item">
            <FaEnvelope style={{ margin: "0px" }} className="icon email-icon" />
            <span>in.techvision@gmail.com</span>
          </div>
          <div className="contact-item">
            <FaPhoneAlt style={{ margin: "0px" }} className="icon phone-icon" />
            <span>(+8542976543)</span>
          </div>
        </div>
        <button className="btn-login">Login</button>
      </div>
    </header>
  );
};

export default Header;
