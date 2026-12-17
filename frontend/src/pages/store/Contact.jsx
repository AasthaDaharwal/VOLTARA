
import { useState } from "react";
import { Mail, MapPin, Send, MessageCircle } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink = `mailto:support@voltara.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">WE ARE HERE TO HELP</span>
        <h1>Let's Start a Conversation.</h1>
        <p>
          Have a question or need assistance? We'd love to hear from you.
          Our team is ready to help.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h2>Contact Information</h2>
          <p>Reach out to us through any of the following channels.</p>

          <div className="contact-info-item">
            <div className="contact-icon"><Mail /></div>
            <div>
              <h3>Email Us</h3>
              <a href="mailto:support@voltara.com">support@voltara.com</a>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon"><MessageCircle /></div>
            <div>
              <h3>Customer Support</h3>
              <p>We're happy to assist with your queries.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon"><MapPin /></div>
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <p>Fill in the details below and we'll be happy to help.</p>

          <div className="contact-form-row">
            <div className="contact-field">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="How can we help?"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            Send Message <Send size={17} />
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
