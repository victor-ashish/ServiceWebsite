import { useState } from "react";
import "../styles/faq.css";

export default function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item card ${open ? "faq-item--open" : ""}`}>
      <button className="faq-item__button" onClick={() => setOpen(!open)} type="button">
        <span>{question}</span>
        <span className="faq-item__icon">{open ? "−" : "+"}</span>
      </button>
      {open ? <p className="faq-item__answer">{answer}</p> : null}
    </div>
  );
}
