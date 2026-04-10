import "../styles/cards.css";

export default function ServiceCard({ index, title, text }) {
  return (
    <article className="card service-card">
      <div className="service-card__index">{String(index + 1).padStart(2, "0")}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
