import React, { useState } from 'react'
import "../css/contact.css"

const Reach = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
        setFormData({ name: "", email: "", message: "" });
    };
    return (
        <div className="contact-container" style={{ padding: "0px 10%" }}>
            <h1 className="page-title">Contact Us</h1>
            <p className="page-subtitle">
                Have questions or want to know more? Connect with us and we'll be happy to help.
            </p>

            <div className="contact-grid">
                {/* Contact Info */}
                <div className="contact-info" style={{ border: "1px solid black" }}>
                    <h2>Get in Touch</h2>
                    <p>📍 Address: TechVision Technologies Bareilly</p>
                    <p>📞 Phone: +91 9876543210</p>
                    <p>✉️ Email: support@edulearn.com</p>
                    <p>🕒 Timings: Mon - Sat (9:00 AM - 7:00 PM)</p>
                </div>

                {/* Contact Form */}
                <div className="contact-form" style={{ border: "1px solid black" }}>
                    <h2>Send a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <button type="submit" className="btn-submit">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Reach