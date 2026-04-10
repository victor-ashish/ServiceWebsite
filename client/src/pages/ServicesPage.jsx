import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import TagList from "../components/TagList";
import { company, services, techStack } from "../data";
import "../styles/services.css";

export default function ServicesPage() {
  return (
    <>
      <section className="section services-page">
        <div className="container services-page__hero">
          <div className="reveal">
            <SectionHeading
              eyebrow="Services"
              title="Professional technology services tailored to real business needs"
              text="JogaApp Technologies Pvt. Ltd. provides custom software development, web application development, automation, consulting, support, and digital solution delivery for businesses that need reliability and results."
            />
            <p className="services-page__lead">
              Whether you need a business website, an internal management platform, system integrations,
              or long-term technical support, our team focuses on building solutions that are practical,
              scalable, and aligned with your operations.
            </p>
          </div>
          <div className="services-page__image reveal reveal--delay">
            <img src={company.servicesImage} alt="Technology services and digital transformation" />
          </div>
        </div>
      

      {/* <section className="section section--alt"> */}
        <div className="container">
          <div className="grid grid--2">
            {services.map((service, index) => (
              <div className="reveal" key={service.title}>
                <ServiceCard index={index} {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container services-page__stack reveal">
          <SectionHeading
            eyebrow="Technology Approach"
            title="Built with maintainability, integration, and performance in mind"
            text="Our projects are designed to support clean development workflows, future enhancements, and practical business usability."
          />
          <TagList items={techStack} />
        </div>
      </section>
    </>
  );
}
