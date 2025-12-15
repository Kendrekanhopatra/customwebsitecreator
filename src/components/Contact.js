import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import './contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic (e.g., send to backend or email)
    alert("Message Sent!");
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We're here to help! Reach out with any questions or inquiries.</p>
      </div>
      <div className="contact-details">
        <div className="contact-info">
          <div className="contact-item">
            <FaPhoneAlt />
            <span>(+123) 456-7890</span>
          </div>
          <div className="contact-item">
            <FaEnvelope />
            <span>support@yourwebsite.com</span>
          </div>
          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>123 Business St, City, Country</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <h2>Send Us a Message</h2>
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
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
