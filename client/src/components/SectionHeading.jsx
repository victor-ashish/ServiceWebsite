import "../styles/section-heading.css";

export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-heading ${center ? "section-heading--center" : ""}`}>
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p className="section-heading__text">{text}</p> : null}
    </div>
  );
}
