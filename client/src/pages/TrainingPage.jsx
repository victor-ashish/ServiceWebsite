import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import FAQItem from "../components/FAQItem";
import "../styles/home.css";

const careerStats = [
  { value: "10+", label: "Growth Paths" },
  { value: "100%", label: "Project-Based Learning" },
  { value: "24/7", label: "Mentor Support" },
  { value: "Real", label: "Industry Exposure" }
];

const openings = [
  {
    title: "Frontend Developer",
    type: "Full Time",
    location: "Remote / On-site",
    text: "Build modern, responsive user interfaces and collaborate closely with backend and design teams."
  },
  {
    title: "Backend Developer",
    type: "Full Time",
    location: "Remote / On-site",
    text: "Design APIs, manage server-side logic, and help deliver reliable systems for client projects."
  },
  {
    title: "Full Stack Developer",
    type: "Full Time",
    location: "Hybrid",
    text: "Work across client and server applications while contributing to scalable business solutions."
  },
  {
    title: "Trainee / Intern",
    type: "Internship",
    location: "Remote",
    text: "Learn through live projects, mentorship, and structured training aligned with industry practices."
  }
];

const trainingPrograms = [
  {
    title: "Web Development Training",
    duration: "8–12 Weeks",
    text: "Learn HTML, CSS, JavaScript, responsive UI building, and project deployment fundamentals."
  },
  {
    title: "MERN Stack Program",
    duration: "10–14 Weeks",
    text: "Build full-stack applications with MongoDB, Express, React, and Node.js using real workflows."
  },
  {
    title: "Backend & API Development",
    duration: "6–10 Weeks",
    text: "Understand Express architecture, REST APIs, authentication, environment variables, and deployment."
  },
  {
    title: "AI & Automation Training",
    duration: "Advanced Track",
    text: "Explore chatbot integration, workflow automation, and practical AI use-cases for modern businesses."
  }
];

const benefits = [
  "Work on real client-oriented solutions",
  "Learn with structured mentorship and guidance",
  "Build strong portfolios with practical projects",
  "Grow in a collaborative and innovation-driven environment",
  "Get exposure to deployment, Git workflows, and industry standards",
  "Receive career guidance, mock interviews, and resume support"
];

const faqs = [
  {
    question: "Who can apply for the training programs?",
    answer: "Students, freshers, career switchers, and early professionals who want hands-on IT training can apply."
  },
  {
    question: "Do you offer internships along with training?",
    answer: "Yes, selected candidates may get internship-style exposure through project-based learning and guided assignments."
  },
  {
    question: "Can I apply for jobs and training from the same page?",
    answer: "Yes. This page is designed to support both hiring and training inquiries in one clear experience."
  },
  {
    question: "Will I work on real projects?",
    answer: "Yes. Our focus is practical learning and business-oriented execution instead of only theoretical concepts."
  }
];

function OpeningCard({ title, type, location, text }) {
  return (
    <article className="card reveal service-card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <span className="section-heading__eyebrow" style={{ marginBottom: 0 }}>{type}</span>
      </div>
      <p style={{ marginBottom: "0.75rem", color: "var(--text-soft, #6b7280)" }}>{location}</p>
      <p>{text}</p>
      <Link to="/contact" className="btn btn--secondary" style={{ marginTop: "1rem" }}>Apply Now</Link>
    </article>
  );
}

function ProgramCard({ title, duration, text }) {
  return (
    <article className="card reveal service-card">
      <span className="section-heading__eyebrow">{duration}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Link to="/contact" className="btn btn--secondary" style={{ marginTop: "1rem" }}>Enroll Now</Link>
    </article>
  );
}

export default function CareerTrainingPage() {
  return (
    <>
      <section className="hero section">
        <div className="container hero__grid">
          <div className="hero__content reveal">
            <p className="section-heading__eyebrow">Careers & Training</p>
            <h1>Build your future with practical opportunities and real-world learning</h1>
            <p className="hero__text">
              Join our team, start your training journey, and grow with a company focused on modern
              technology solutions, client delivery, and continuous skill development.
            </p>

            <div className="hero__actions">
              <Link to="/career" className="btn btn--secondary">Apply for Careers</Link>
              <Link to="/training" className="btn btn--primary">Explore Training</Link>
            </div>

            <div className="stats-grid">
              {careerStats.map((item) => (
                <StatCard key={item.label} {...item} />
              ))}
            </div>
          </div>

          <div className="hero__media reveal reveal--delay">
            <div className="image-panel">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                alt="Career and training opportunities in a modern technology environment"
              />
              <div className="floating-card">
                <h3>Growth Overview</h3>
                <p>Career paths, mentorship, and skill development designed for long-term success</p>
                <div className="progress-group">
                  <span>Hands-on Learning</span>
                  <div className="progress"><div style={{ width: "92%" }} /></div>
                </div>
                <div className="progress-group">
                  <span>Career Support</span>
                  <div className="progress"><div style={{ width: "88%" }} /></div>
                </div>
                <div className="progress-group">
                  <span>Industry Exposure</span>
                  <div className="progress"><div style={{ width: "90%" }} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Training Programs"
            title="Industry-relevant training built around practical execution"
            text="Our training tracks are designed for learners who want more than theory and prefer live project exposure, guided mentorship, and portfolio-ready outcomes."
          />
          <div className="grid grid--2">
            {trainingPrograms.map((item) => (
              <ProgramCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container portfolio-section__grid">
          <div className="portfolio-section__content reveal">
            <SectionHeading
              eyebrow="Training Outcomes"
              title="What candidates and trainees can expect"
              text="The goal is to help individuals become job-ready, technically confident, and capable of contributing to business-facing software projects."
            />
            <div className="grid grid--1 portfolio-list">
              <article className="portfolio-list__item card">
                <h3>Real Project Exposure</h3>
                <p>Work on realistic case-study style tasks and implementation flows similar to modern client projects.</p>
              </article>
              <article className="portfolio-list__item card">
                <h3>Portfolio Development</h3>
                <p>Build strong project showcases that support interview preparation and professional credibility.</p>
              </article>
              <article className="portfolio-list__item card">
                <h3>Career Readiness</h3>
                <p>Gain support in resume building, Git workflows, deployment basics, and interview-focused preparation.</p>
              </article>
            </div>
          </div>
          <div className="portfolio-section__image reveal reveal--delay">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
              alt="Students and professionals learning modern software development"
            />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container faq-section">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Common questions about careers and training"
            text="This section helps visitors quickly understand opportunities, expectations, and the type of support available."
          />
          <div className="faq-list">
            {faqs.map((item) => (
              <div className="reveal" key={item.question}>
                <FAQItem {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-card card reveal">
            <div>
              <span className="section-heading__eyebrow">Start With Us</span>
              <h2>Looking for a career opportunity or practical training path?</h2>
              <p>
                Connect with us to explore current openings, training tracks, internship pathways,
                and growth opportunities aligned with your goals.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
