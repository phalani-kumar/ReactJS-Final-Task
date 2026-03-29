import React from "react";

export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>

      <p className="contact-desc">
        Have questions or feedback? We’d love to hear from you. Reach out to us 
        through any of the following ways.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <div className="icon">📍</div>
          <h3>Address</h3>
          <p>Hyderabad, India</p>
        </div>

        <div className="contact-card">
          <div className="icon">📞</div>
          <h3>Phone</h3>
          <p>+91 9999999999</p>
        </div>

        <div className="contact-card">
          <div className="icon">📧</div>
          <h3>Email</h3>
          <p>support@foodexpress.com</p>
        </div>

        <div className="contact-card">
          <div className="icon">⏰</div>
          <h3>Working Hours</h3>
          <p>24/7 Service Available</p>
        </div>

      </div>
    </div>
  );
}