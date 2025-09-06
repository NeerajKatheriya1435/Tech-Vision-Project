import React from "react";
import "../css/header.css";
import { Link } from "react-router-dom";

const courses = [
  {
    category: "Python Full Stack Development",
    items: [
      "HTML, CSS & JavaScript",
      "Bootstrap & Responsive Design",
      "Python Basics & Advanced Concepts",
      "Django / Flask Framework",
      "REST API Development",
      "Database (MySQL, PostgreSQL)",
      "Authentication & Authorization",
      "Deployment on Cloud (AWS/Heroku)",
    ],
  },
  {
    category: "Java Full Stack Development",
    items: [
      "HTML, CSS & JavaScript",
      "React.js / Angular (Frontend)",
      "Core Java & Advanced Java",
      "Spring & Spring Boot",
      "REST API Development",
      "Database (MySQL, Oracle, MongoDB)",
      "Authentication & JWT",
      "Deployment on Cloud (AWS, Docker)",
    ],
  },
  {
    category: ".NET Framework Web Development",
    items: [
      "HTML, CSS & JavaScript",
      "C# Programming",
      "ASP.NET Core MVC",
      "Entity Framework (EF)",
      "REST API Development",
      "Database (SQL Server)",
      "Authentication & Identity Management",
      "Deployment on Azure / IIS",
    ],
  },
  {
    category: "Python Web Development",
    items: [
      "HTML, CSS & JavaScript",
      "Bootstrap / Tailwind CSS",
      "Python Basics",
      "Flask / Django Framework",
      "Database (SQLite, MySQL, PostgreSQL)",
      "REST API Development",
      "Authentication & Sessions",
      "Deployment on Cloud (Heroku, AWS)",
    ],
  },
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
                    <span>{cat.category} ▸</span>
                    <ul className="submenu-items">
                      {cat.items.map((course, i) => (
                        <li key={i}>
                          <Link
                            to={`/courses/${course.replace(/\s+/g, "-").toLowerCase()}`}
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
        <button className="btn-login">Login</button>
      </div>
    </header>
  );
};

export default Header;
