import React from "react";
import Layout from "../Layout/Layout";
import "../css/about.css";
import { FolderKanban, Users, Building2 } from "lucide-react"; // Icons

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About <span>Techvision Technologies</span></h1>
        <p>
          Empowering the next generation of Computer Science and IT professionals
          with skills that matter, mentors who care, and opportunities that inspire growth.
        </p>
      </section>

      {/* Zig-Zag Sections */}
      <section className="about-section">
        <div className="about-image">
          <img src="https://media.istockphoto.com/id/1334591614/photo/man-using-digital-tablet-online-connect-to-internet-banking-currency-exchange-online-shopping.jpg?s=612x612&w=0&k=20&c=nejA5SuHcN2fAdO7Bkaf9pJrwzyLPBCyOLZgMaslGko=" alt="Who We Are" />
        </div>
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            <strong>Techvision Technologies</strong> is a leading technology and training
            company dedicated to preparing students and professionals for the digital era.
            With strong academic partnerships and industry expertise, we provide practical,
            career-focused learning experiences.
          </p>
        </div>
      </section>

      <section className="about-section reverse">
        <div className="about-image">
          <img src="https://gosharpener.com/content/uploads/photos/2024/10/sngine_c231b5ceffef422c6ff8a74d6e9c82c2.webp" alt="What We Offer" />
        </div>
        <div className="about-text">
          <h2>What We Offer</h2>
          <p>
            From foundational courses to advanced programs, we cover Programming,
            DSA, Web Development, AI, Cloud Computing, and Cybersecurity. Our curriculum
            ensures both beginners and advanced learners gain relevant skills.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-image">
          <img src="https://thumbs.dreamstime.com/b/our-goals-concept-arrow-wooden-road-sign-gray-background-50969022.jpg" alt="Our Mission" />
        </div>
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            Our mission is to <strong>bridge the gap between academics and industry</strong>
            by providing project-based learning, expert mentorship, and real-world exposure.
            We prepare students not just for jobs but for innovation and leadership.
          </p>
        </div>
      </section>

      <section className="about-section reverse">
        <div className="about-image">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzgVDI53pyTTf65_HOf7THjxgIf_WJ9fLJdUKB_vCq_wIsVI3VKO09YBwsvKtaa7YsKQU&usqp=CAU" alt="Why Choose Us" />
        </div>
        <div className="about-text">
          <h2>Why Choose Us</h2>
          <p>
            Experienced mentors, flexible learning modes, hands-on projects, and
            dedicated placement assistance make us the preferred choice for aspiring tech professionals.
          </p>
        </div>
      </section>

      {/* Stats / Reach Section */}
      <section className="about-stats">
        <div className="stat-card">
          <div className="icon-circle">
            <FolderKanban className="icon" />
          </div>
          <h3>150+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-card">
          <div className="icon-circle">
            <Users className="icon" />
          </div>
          <h3>5000+</h3>
          <p>Satisfied Clients & Students</p>
        </div>
        <div className="stat-card">
          <div className="icon-circle">
            <Building2 className="icon" />
          </div>
          <h3>10+</h3>
          <p>Branches Nationwide</p>
        </div>
      </section>
    </Layout>
  );
};

export default About;
