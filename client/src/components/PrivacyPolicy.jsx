import React from "react";
import '../css/privacyPolicy.css';
import Layout from "../Layout/Layout";

export default function PrivacyPolicy() {
    return (
        <Layout>
            <main className="tv-privacy-root">
                <section className="tv-privacy-hero">
                    <div className="tv-privacy-container">
                        <h1>Privacy & Policy</h1>
                        <p className="subtitle">TechVision Technologies — Education Services</p>
                    </div>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>1. Introduction</h2>
                    <p>
                        TechVision Technologies ("we", "our", "us") is committed to protecting the
                        privacy of students, parents, and visitors who use our website and services.
                        This Privacy Policy explains what information we collect, how we use it, and
                        the choices you have.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>2. Information We Collect</h2>
                    <ul>
                        <li><strong>Personal information:</strong> name, email, phone number, address (if provided).</li>
                        <li><strong>Account data:</strong> course enrollments, progress, quiz scores, certificates.</li>
                        <li><strong>Usage data:</strong> pages visited, session length, device and browser info, IP address.</li>
                        <li><strong>Payment data:</strong> processed via third-party gateways — we don’t store full card details.</li>
                    </ul>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>3. How We Use Information</h2>
                    <ol>
                        <li>Provide and manage services and courses.</li>
                        <li>Process payments and send invoices.</li>
                        <li>Improve website and personalize user experience.</li>
                        <li>Send updates and promotional material (with opt-out option).</li>
                        <li>Detect and prevent fraud or security issues.</li>
                    </ol>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>4. Cookies and Tracking</h2>
                    <p>
                        We use cookies to remember preferences, analyze site traffic, and support features
                        like login and course progress. You can control cookies via your browser settings.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>5. Third-party Services</h2>
                    <p>
                        We may use third-party services (Google Analytics, Stripe, PayPal, etc.).
                        These services have their own privacy policies.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>6. Data Retention</h2>
                    <p>
                        We retain personal data as long as necessary or required by law.
                        Account deletion requests will be honored subject to legal obligations.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>7. Security</h2>
                    <p>
                        We implement security measures, but no method is 100% secure.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>8. Children’s Privacy</h2>
                    <p>
                        Our services are not for children under 13. If data was collected accidentally,
                        please contact us to request deletion.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>9. Your Rights</h2>
                    <p>
                        You may have rights to access, correct, or delete your personal data.
                        Contact us to exercise these rights.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section">
                    <h2>10. Changes to This Policy</h2>
                    <p>
                        We may update this policy. Major updates will be communicated with an updated date.
                    </p>
                </section>

                <section className="tv-privacy-container tv-section tv-contact">
                    <h2>11. Contact Us</h2>
                    <p>
                        Email: <a href="mailto:privacy@techvision.example">privacy@techvision.example</a><br />
                        Address: TechVision Technologies, [Office address]
                    </p>
                </section>
            </main>
        </Layout>
    );
}
