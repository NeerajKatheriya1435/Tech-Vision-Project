
import React, { useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import "../css/contact.css";
import MapSection from "./MapSection";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [responseMessage, setResponseMessage] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResponseMessage("");

        try {
            const res = await axios.post(
                "http://localhost:5000/api/candidate/create-message",
                formData
            );

            if (res.status === 201 || res.status === 200) {
                setResponseMessage("Thank you! Your message has been sent.");
                setFormData({ name: "", email: "", message: "" });
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setResponseMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-container">
            <h1 className="page-title">Contact Us</h1>
            <p className="page-subtitle">
                Have questions or want to know more? Connect with us and we'll be happy to help.
            </p>

            <div className="contact-grid">
                <MapSection />

                {/* Contact Form */}
                <div className="contact-form" style={{ background: "#f2eff8" }} >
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
                            type="number"
                            name="number"
                            placeholder="Your Number"
                            value={formData.number}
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
                            rows="3"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <button type="submit" className="btn-submit" disabled={loading}>
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>
                    {responseMessage && <p className="response-message">{responseMessage}</p>}
                </div>
            </div>
        </div>
    );
};

export default Contact;
