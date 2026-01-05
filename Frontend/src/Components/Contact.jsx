import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_m4b432o',      // ✅ Service ID
        'template_ide4hwt',     // ✅ Template ID
        formRef.current,
        'fgBHFg1-fTqDwHip7'     // ✅ Public Key
      )
      .then(
        () => {
          alert('Message sent successfully ✅');
          formRef.current.reset();
        },
        (error) => {
          alert('Failed to send message ❌');
          console.error(error);
        }
      );
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-row">

          {/* LEFT SIDE */}
          <div className="contact-col-info">
            <h2 className="contact-title">Contact Me</h2>
            <h3 className="contact-subtitle">Get In Touch</h3>
            <p className="contact-description">
              I am available for freelance work or full-time opportunities.
              Feel free to reach out using the form.
            </p>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-col-form">
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="contact-form"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="glass-input"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="glass-input"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                className="glass-input"
                required
              ></textarea>

              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
