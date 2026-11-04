"use client";
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { personalInfo } from '@/data';

const Contact = () => {
  const [result, setResult] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    setIsSubmitting(true);
    setResult("Sending....");
    const formData = new FormData(form);

    formData.append("access_key", "b113dba1-cdcd-4b4e-aa7a-8debd3e5737b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully! I'll get back to you soon.");
        form.reset();
      } else {
        console.log("Error", data);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Failed to send message. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const items = [
    { icon: <Mail size={20} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <Phone size={20} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <MapPin size={20} />, label: 'Location', value: personalInfo.location, href: '#contact' },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title section-title-lg">Let's Work Together</h2>
          <p className="section-sub section-sub-lg">
            Ready to bring your next project to life? Let's discuss how my expertise in full-stack development can help achieve your goals.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            {items.map((item, i) => (
              <a key={i} href={item.href} className="contact-item">
                <div className="contact-item-icon">{item.icon}</div>
                <div className="contact-item-text">
                  <div className="contact-item-label">{item.label}</div>
                  <div className="contact-item-value">{item.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-title">Send a Message</h3>
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-name">Name</label>
                  <input id="c-name" className="form-input" type="text" name="name" required placeholder="Your Name" autoComplete="name" />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-email">Email</label>
                  <input id="c-email" className="form-input" type="email" name="email" required placeholder="your@email.com" autoComplete="email" />
                </div>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="c-message">Message</label>
                <textarea id="c-message" className="form-input" rows={5} name="message" required placeholder="How can I help you?"></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="form-submit">
                <Send size={18} />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {result && (
                <p className="form-result" style={{ color: result.includes('successfully') ? '#4ade80' : '#f87171' }}>
                  {result}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
