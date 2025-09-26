import React from 'react'
import Layout from '../Layout/Layout'
import "../css/home.css"
import { Link } from 'react-router-dom'

// Import carousel library
import Slider from "react-slick";
import { BookOpen, UserCheck, Clock, Briefcase } from "lucide-react"; // icons
import Reach from './Reach'


const Home = () => {

  // Carousel 1 (Images)
  const bannerImages = [
    "images/front-first.jpg",
    "images/front-second.jpg",
    "images/front-third.jpg",
    "images/front-fourth.jpg"
  ];

  // Carousel 2 (Feedback)
  const feedbacks = [
    { image: "images/students/std1.jpg", name: "Abhishek Kumar", feedback: "The courses are very practical and easy to understand!" },
    { image: "images/students/std2.jpg", name: "Amit Verma", feedback: "Mentors are very supportive and guided me step by step." },
    { image: "images/students/std3.jpg", name: "Priya Singh", feedback: "I loved the hands-on projects. Helped me get a job." },
    { image: "images/students/std4.jpg", name: "Neha Gupta", feedback: "Best learning experience with real industry insights." },
    { image: "images/students/std5.jpg", name: "Ujjawal Deval", feedback: "Certificates added real value to my resume." }
  ];
  // Custom Next Arrow
  // Custom Next Arrow (Bottom Center)
  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        style={{
          position: "absolute",
          bottom: "-60px", // carousel ke neeche
          left: "52%",     // thoda right side
          transform: "translateX(-50%)",
          width: "40px",
          height: "40px",
          background: "#4a6cf7",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
          zIndex: 10
        }}
      >
        &gt;
      </div>
    );
  };

  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        style={{
          position: "absolute",
          bottom: "-60px", // same level as next
          left: "48%",     // thoda left side
          transform: "translateX(-50%)",
          width: "40px",
          height: "40px",
          background: "#4a6cf7",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
          zIndex: 10
        }}
      >
        &lt;
      </div>
    );
  };





  const bannerSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />
  };



  const feedbackSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };



  return (
    <>
      <Layout>
        {/* Carousel 1 */}
        <section className="carousel-banner" style={{ position: "relative", height: "90vh" }}>
          <Slider {...bannerSettings}>
            {bannerImages.map((img, index) => (
              <div key={index}>
                <img src={img} alt={`Slide ${index}`} />
              </div>
            ))}
          </Slider>
        </section>
        {/* Highlights Strip Section */}
        {/* Highlights Strip Section */}
        <section className="highlights-strip">
          <div className="highlight-item">
            <BookOpen size={32} className="highlight-icon" />
            <span>Learn The Essential Skills</span>
          </div>
          <div className="highlight-item">
            <UserCheck size={32} className="highlight-icon" />
            <span>Earn Certificates & Degrees</span>
          </div>
          <div className="highlight-item">
            <Clock size={32} className="highlight-icon" />
            <span>Get Ready for The Next Career</span>
          </div>
          <div className="highlight-item">
            <Briefcase size={32} className="highlight-icon" />
            <span>Master at Different Areas</span>
          </div>
        </section>



        <div className="home-container">
          {/* Hero Section */}
          <section className="hero">
            <div className="hero-content">
              <h1>Welcome to TechVision Technologies</h1>
              <p>
                Learn modern skills with interactive courses, hands-on projects,
                and expert guidance. Start your journey today!
              </p>
              <Link to="/courses" className="btn-primary">
                Explore Courses
              </Link>
            </div>
            <div className="hero-image">
              <img
                src="https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsX29mZmljZV8zMF9waG90b19vZl95b3VuZ19zb3V0aF9hc2lhbl9naXJsX2hvbGRpbmdfc3R1ZF8xOTQyYTRkYi01YjA5LTQ2NDItYjc0YS04YjU4MjdiYjhjMjhfMi5qcGc.jpg"
                alt="Learning Illustration"
              />
            </div>
          </section>
          {/* Features Section */}
          <section className="features">
            <h2 className='underLine-heading'>Why Choose Us?</h2>
            <div className="feature-grid">
              <div className="feature-card">
                <h3>📚 Expert Mentors</h3>
                <p>Learn directly from industry professionals with years of experience.</p>
              </div>
              <div className="feature-card">
                <h3>💻 Practical Projects</h3>
                <p>Work on real-world projects to strengthen your portfolio.</p>
              </div>
              <div className="feature-card">
                <h3>🎓 Certifications</h3>
                <p>Earn certificates that boost your career opportunities.</p>
              </div>
            </div>
          </section>
          {/* What We Offer */}
          <section className="offer">
            <h2 className='underLine-heading'>What We Offer</h2>
            <div className="offer-grid">
              <div className="offer-card">
                <BookOpen size={40} className="icon blue" />
                <h3>Interactive Learning</h3>
                <p>Engaging content with live examples and practice sessions.</p>
              </div>

              <div className="offer-card">
                <UserCheck size={40} className="icon green" />
                <h3>Personal Mentorship</h3>
                <p>One-on-one guidance to solve doubts and career advice.</p>
              </div>

              <div className="offer-card">
                <Clock size={40} className="icon orange" />
                <h3>Flexible Learning</h3>
                <p>Study anytime, anywhere with recorded and live sessions.</p>
              </div>

              <div className="offer-card">
                <Briefcase size={40} className="icon purple" />
                <h3>Placement Assistance</h3>
                <p>Get job-oriented training with mock interviews and resume prep.</p>
              </div>
            </div>
          </section>

          {/* Feedback Carousel */}
          <section className="feedback">
            <h2 className='underLine-heading'>What Our Students Say</h2>
            <Slider {...feedbackSettings}>
              {feedbacks.map((f, index) => (
                <div className="feedback-card" key={index}>
                  <img src={f.image} alt={f.name} />
                  <p>"{f.feedback}"</p>
                  <h4>- {f.name}</h4>
                </div>
              ))}
            </Slider>
          </section>

          {/* Call to Action */}
          {/* <section className="cta">
            <h2>Ready to Upskill?</h2>
            <p>Join thousands of learners and accelerate your career growth today.
              Gain hands-on experience with real-world projects and industry experts.
              Unlock new opportunities, build confidence, and stay ahead in the tech world.
              Your journey to success starts here.</p>
            <Link to="/contact" className="btn-secondary">
              Get Started
            </Link>
          </section> */}

          <section className="cta">
            <div className="cta-content">
              <h2>🚀 Ready to Upskill?</h2>
              <p>
                Join thousands of learners and accelerate your career growth today.
                Gain hands-on experience with real-world projects and industry experts.
                Unlock new opportunities, build confidence, and stay ahead in the tech world.
                Your journey to success starts here — don’t wait for tomorrow!
              </p>
              <Link to="/contact" className="btn-secondary">
                Get Started
              </Link>
            </div>
          </section>
          <hr />
          <Reach />
        </div>
      </Layout>
    </>
  )
}

export default Home
