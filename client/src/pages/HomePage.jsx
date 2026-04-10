import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import FeatureCard from "../components/FeatureCard";
import TestimonialCard from "../components/TestimonialCard";
import ProcessCard from "../components/ProcessCard";
import FAQItem from "../components/FAQItem";
import TagList from "../components/TagList";
import StatCard from "../components/StatCard";
import {
  company,
  stats,
  services,
  features,
  testimonials,
  industries,
  techStack,
  processSteps,
  portfolio,
  faqs,
  seoContent
} from "../data";
import "../styles/home.css";

export default function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="container hero__grid">
          <div className="hero__content reveal">
            <p className="section-heading__eyebrow">Professional IT services for growing businesses</p>
            <h1>{seoContent.heroHeading}</h1>
            <p className="hero__text">{seoContent.heroText}</p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary">Discuss Your Requirement</Link>
              <Link to="/services" className="btn btn--secondary">View Our Services</Link>
            </div>

            <div className="stats-grid">
              {stats.map((item) => (
                <StatCard key={item.label} {...item} />
              ))}
            </div>
          </div>

          <div className="hero__media reveal reveal--delay">
            <div className="image-panel">
              <img src={company.heroImage} alt="JogaApp Technologies team working on software solutions" />
              <div className="floating-card">
                <h3>Technology Delivery Overview</h3>
                <p>Focused on quality, speed, and business value</p>
                <div className="progress-group">
                  <span>Project Alignment</span>
                  <div className="progress"><div style={{ width: "90%" }} /></div>
                </div>
                <div className="progress-group">
                  <span>Client Collaboration</span>
                  <div className="progress"><div style={{ width: "94%" }} /></div>
                </div>
                <div className="progress-group">
                  <span>Solution Reliability</span>
                  <div className="progress"><div style={{ width: "88%" }} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Our Services"
            title="Comprehensive IT services designed around business outcomes"
            text="We help businesses strengthen their operations, improve digital presence, and build reliable software systems that support long-term growth."
          />
          <div className="grid grid--3">
            {services.map((service, index) => (
              <div className="reveal" key={service.title}>
                <ServiceCard index={index} {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Industries We Support"
            title="Solutions shaped for real business environments"
            text="Our services can be adapted for multiple industries that need better systems, stronger digital presence, and reliable technology execution."
            center
          />
          <div className="reveal">
            <TagList items={industries} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Process"
            title="How JogaApp Technologies works with clients"
            text="A structured delivery approach helps us reduce confusion, build trust, and move projects forward with clarity."
          />
          <div className="grid grid--4">
            {processSteps.map((item) => (
              <div className="reveal" key={item.step}>
                <ProcessCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section portfolio-section">
        <div className="container portfolio-section__grid">
          <div className="portfolio-section__content reveal">
            <SectionHeading
              eyebrow="Case Study Style Showcase"
              title="Examples of the type of digital solutions we can build"
              text="These sample solution categories help clients understand the level of systems and services JogaApp Technologies can deliver."
            />
            <div className="grid grid--1 portfolio-list">
              {portfolio.map((item) => (
                <article className="portfolio-list__item card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="portfolio-section__image reveal reveal--delay">
            <img src={company.portfolioImage} alt="Digital analytics and business dashboard" />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Technology Focus"
            title="Modern tools and scalable architecture thinking"
            text="We build with practical technologies and clean structures that support maintainability, integrations, and business growth."
            center
          />
          <div className="reveal">
            <TagList items={techStack} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose JogaApp"
            title="A dependable technology partner for modern businesses"
            text="Our work combines technical expertise, business understanding, clean execution, and ongoing support."
            center
          />
          <div className="grid grid--3">
            {features.map((feature) => (
              <div className="reveal" key={feature.title}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Client Experience"
            title="What businesses appreciate about working with us"
            text="We focus on clear communication, practical solutions, and professional delivery that clients can trust."
          />
          <div className="grid grid--3">
            {testimonials.map((testimonial) => (
              <div className="reveal" key={testimonial.name + testimonial.role}>
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container faq-section">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Answers clients commonly look for before reaching out"
            text="A clear FAQ section improves trust, helps with SEO depth, and gives clients confidence about what to expect."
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
              <p className="section-heading__eyebrow">Let’s Talk</p>
              <h2>Need a reliable IT partner for your next business solution?</h2>
              <p>
                JogaApp Technologies Pvt. Ltd. is ready to support your software, web, automation,
                and technical consulting requirements.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary">Contact JogaApp Technologies</Link>
          </div>
        </div>
      </section>
    </>
  );
}
