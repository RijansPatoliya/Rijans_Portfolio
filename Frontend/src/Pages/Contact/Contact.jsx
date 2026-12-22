import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaPaperPlane, FaCopy, FaCheck } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = 'rijans.patoliya.cg@gmail.com';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      toast.success('Email address copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(emailAddress);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    emailjs
      .send(
        'service_4qrd6rk',
        'template_2r480fp',
        formData,
        'BQ2VzFLCCB-cyp4N_'
      )
      .then(() => {
        toast.success('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        toast.error('Failed to send message. Please try emailing directly.');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section className="contact-section">
      <ToastContainer position="top-right" autoClose={3500} theme="dark" />

      <div className="container">
        <div className="contact-header-bar">
          <div className="contact-heading-group">
            <span className="editorial-index">01 / GET IN TOUCH</span>
            <h1 className="editorial-bar-title">
              Start a <em className="editorial-serif">Conversation</em>
            </h1>
          </div>
          <span className="contact-response-note">AHMEDABAD, IN · REPLIES WITHIN 24H</span>
        </div>

        <div className="contact-frame">
          {/* Left: Blush-Rose Direct Dispatch Panel */}
          <div className="contact-blush-col">
            <div className="contact-blush-top">
              <span className="contact-blush-kicker">DIRECT CHANNELS</span>
              <h2 className="contact-blush-title">
                Let&apos;s build something intentional together.
              </h2>
              <p className="contact-blush-desc">
                Open for freelance client builds, full-stack internships, and product engineering
                collaborations.
              </p>
            </div>

            <div className="contact-blush-rows">
              <div className="contact-blush-row">
                <div className="contact-row-meta">
                  <span className="contact-row-label">EMAIL</span>
                  <a href={`mailto:${emailAddress}`} className="contact-row-link">
                    {emailAddress}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-copy-btn"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-blush-row">
                <div className="contact-row-meta">
                  <span className="contact-row-label">BASE</span>
                  <span className="contact-row-value">Ahmedabad, Gujarat, India (IST)</span>
                </div>
              </div>

              <div className="contact-blush-row">
                <div className="contact-row-meta">
                  <span className="contact-row-label">AVAILABILITY</span>
                  <span className="contact-row-value">Freelance &amp; Full-Stack Roles</span>
                </div>
              </div>
            </div>

            <div className="contact-blush-links">
              <a
                href="https://www.linkedin.com/in/rijans-patoliya/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-dark-pill"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/RijansPatoliya"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-dark-pill"
              >
                GitHub ↗
              </a>
              <a
                href="https://drive.google.com/drive/folders/1zdPuWq96ijZxpByOiUjStc1ZczAsliGM"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-dark-pill"
              >
                Resume ↗
              </a>
            </div>
          </div>

          {/* Right: Obsidian Message Dispatch Form */}
          <div className="contact-form-col">
            <div className="contact-form-topbar">
              <span>SEND A BRIEF</span>
              <span>DIRECT DISPATCH</span>
            </div>

            <form className="contact-form-body" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    01 / YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Rijans Patoliya"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    02 / EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  03 / PROJECT OR MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Share a quick overview of your project, timeline, or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={6}
                  required
                />
              </div>

              <div className="contact-submit-row">
                <span className="contact-privacy-note">
                  Sent directly to {emailAddress}
                </span>
                <button
                  type="submit"
                  className="btn-accent contact-submit-btn"
                  disabled={isSubmitting}
                >
                  <FaPaperPlane aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
