import "../styles/process.css";

export default function ProcessCard({ step, title, text }) {
  return (
    <article className="process-card card">
      <div className="process-card__step">{step}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
