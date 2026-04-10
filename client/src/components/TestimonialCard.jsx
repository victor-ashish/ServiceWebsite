import "../styles/cards.css";

export default function TestimonialCard({ quote, name, role }) {
  return (
    <blockquote className="card testimonial-card">
      <p>“{quote}”</p>
      <footer>
        <strong>{name}</strong>
        <span>{role}</span>
      </footer>
    </blockquote>
  );
}
