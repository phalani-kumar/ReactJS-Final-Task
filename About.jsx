import React from "react";

export default function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>

      <p className="about-desc">
        We are a modern food delivery platform committed to providing a seamless 
        and enjoyable experience. Our mission is to deliver fresh, high-quality 
        meals quickly and reliably, ensuring customer satisfaction at every step.
      </p>

      <div className="about-grid">

        <div className="about-card">
          <div className="icon">🍽️</div>
          <h3>Our Mission</h3>
          <p>Deliver fresh and delicious meals with speed and quality.</p>
        </div>

        <div className="about-card">
          <div className="icon">🌍</div>
          <h3>Our Vision</h3>
          <p>To become the most trusted food delivery platform globally.</p>
        </div>

        <div className="about-card">
          <div className="icon">⭐</div>
          <h3>Quality Focus</h3>
          <p>We ensure high standards in every meal we deliver.</p>
        </div>

        <div className="about-card">
          <div className="icon">🤝</div>
          <h3>Customer First</h3>
          <p>Your satisfaction is our top priority always.</p>
        </div>

      </div>
    </div>
  );
}