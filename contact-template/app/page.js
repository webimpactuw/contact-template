"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

// email.js variables
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
// the template id for your personal notificaiton email template
const NOTIFICATION_TEMPLATE_ID = "YOUR_NOTIFICATION_TEMPLATE_ID";
// template id for your auto-reply email template
const REPLY_TEMPLATE_ID         = "YOUR_REPLY_TEMPLATE_ID";

export default function ContactForm() {
  const formRef = useRef(null);
  const [fields, setFields] = useState({ from_name: "", from_email: "", message: "" });
  // idle | loading | success | error
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);

      // notification is sent to you via the personal notification template
      await emailjs.sendForm(EMAILJS_SERVICE_ID, NOTIFICATION_TEMPLATE_ID, formRef.current);

      // email send confirmation sent to the user via the auto-reply template
      await emailjs.sendForm(EMAILJS_SERVICE_ID, REPLY_TEMPLATE_ID, formRef.current);

      setStatus("success");
      setFields({ from_name: "", from_email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const isLoading = status === "loading";

  return (
    <section className="contact-section">
      <div className="contact-inner">

        {/* left side content */}
        <div className="contact-intro">
          <h2 className="contact-heading">Get in touch with us!</h2>
          <p className="contact-sub">
            Fill out our contact form and we'll try our best to get back to you within 2 business days.
          </p>
        </div>

        {/* contact form */}
        <div className="form-card">
          {status === "success" ? (
            <div className="success-state">
              <div className="success-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l6 6L23 8" stroke="currentColor" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Your message has been sent!</h3>
              <p>Thank you, {fields.from_name}! Make sure to check your inbox for a confirmation email!</p>
              <button className="btn-reset" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="from_name">Name</label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  placeholder="Your name"
                  value={fields.from_name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="name"
                />
              </div>

              <div className="field-group">
                <label htmlFor="from_email">Email</label>
                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  placeholder="name@example.com"
                  value={fields.from_email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>

              <div className="field-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your message..."
                  value={fields.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  rows={5}
                />
              </div>

              {status === "error" && (
                <p className="error-msg">
                  Oh no, Something went wrong! Please try again!
                </p>
              )}

              <button type="submit" className="btn-submit" disabled={isLoading}>
                {isLoading ? (
                  <span className="spinner-wrap">
                    <span className="spinner" />
                    Sending…
                  </span>
                ) : (
                  <>
                    Send message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}