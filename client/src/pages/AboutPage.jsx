import SectionHeading from "../components/SectionHeading";
import ProcessCard from "../components/ProcessCard";
import TagList from "../components/TagList";
import { company, seoContent, industries, processSteps } from "../data";
import "../styles/about.css";

export default function AboutPage() {
  return (
    <>
      <section className="section about-page">
        <div className="container about-page__grid">
          <div className="about-page__image reveal">
            <img src={company.aboutImage} alt="JogaApp Technologies team discussion" />
          </div>

          <div className="reveal reveal--delay">
            <SectionHeading
              eyebrow="About Us"
              title="JogaApp Technologies Pvt. Ltd. helps businesses build with confidence"
              text={seoContent.aboutText}
            />
            <div className="about-page__content">
              <p>
                Our company is committed to delivering professional IT services that improve the way
                businesses work, communicate, and grow. We understand that every client has unique
                challenges, so our solutions are planned carefully and developed with purpose.
              </p>
              <p>
                From software platforms and websites to automation, support, and digital consulting,
                our goal is to become a trusted partner clients can rely on for both immediate needs
                and future technology expansion.
              </p>
              <p>
                We value clear communication, quality execution, and strong post-delivery support,
                making it easier for clients to work with a team that is technically capable and
                professionally dependable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container about-page__block reveal">
          <SectionHeading
            eyebrow="Industries"
            title="Business areas we can support"
            text="Our work can be adapted to different business models, operational flows, and digital maturity levels."
          />
          <TagList items={industries} />
        </div>
      </section>

      <section className="section">
        <div className="container about-page__block">
          <SectionHeading
            eyebrow="How We Work"
            title="A professional, structured engagement process"
            text="Clients benefit from a clear process that reduces uncertainty and keeps execution aligned with business goals."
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
    </>
  );
}
