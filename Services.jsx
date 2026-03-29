import React from "react";

export default function Services() {
  return (
    <div className="services-container">
      <h1 className="services-title">Our Services</h1>

      <p className="services-desc">
        We provide fast and reliable delivery of freshly prepared, high-quality 
        meals right to your doorstep, ensuring a seamless and satisfying experience.
      </p>

      <div className="services-grid">

        <div className="service-card">
          <div className="icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Quick and reliable delivery ensuring your food arrives hot and fresh.</p>
        </div>

        <div className="service-card">
          <div className="icon">🍔</div>
          <h3>Quality Food</h3>
          <p>Delicious meals prepared with fresh ingredients and high standards.</p>
        </div>

        <div className="service-card">
          <div className="icon">📦</div>
          <h3>Safe Packaging</h3>
          <p>Hygienic and secure packaging to maintain food quality.</p>
        </div>

        <div className="service-card">
          <div className="icon">💬</div>
          <h3>24/7 Support</h3>
          <p>Our support team is always ready to assist you anytime.</p>
        </div>

      </div>
    </div>
  );
}