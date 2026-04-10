import { useState } from "react";
import "../styles/contact-form.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ loading: true, message: "", error: false });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setStatus({ loading: false, message: data.message, error: false });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        loading: false,
        message: error.message || "Unable to send message.",
        error: true
      });
    }
  }

  return (
    <form className="contact-form card" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Tell us about your project"
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <button className="btn btn--primary btn--full" type="submit" disabled={status.loading}>
        {status.loading ? "Sending..." : "Send Message"}
      </button>

      {status.message ? (
        <p className={`form-status ${status.error ? "form-status--error" : "form-status--success"}`}>
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
