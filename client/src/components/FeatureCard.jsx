import "../styles/cards.css";

export default function FeatureCard({ title, text }) {
  return (
    <article className="card feature-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
