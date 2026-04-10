import ContactForm from "../components/ContactForm";
import SectionHeading from "../components/SectionHeading";
import FAQItem from "../components/FAQItem";
import { company, faqs } from "../data";
import "../styles/contact.css";

export default function ContactPage() {
  return (
    <>
      <section className="section contact-page">
        <div className="container contact-page__grid">
          <div className="reveal">
            <SectionHeading
              eyebrow="Contact Us"
              title="Speak with JogaApp Technologies Pvt. Ltd."
              text="If your business needs software development, web solutions, automation, support, or technology consulting, our team is ready to help."
            />
            <div className="contact-details card">
              <p className="contact-details__item"><strong>Company:</strong> {company.name}</p>
              <p className="contact-details__item"><strong>Email:</strong> {company.email}</p>
              <p className="contact-details__item"><strong>Phone:</strong> {company.phone}</p>
              <p className="contact-details__item"><strong>Location:</strong> {company.location}</p>
              <p className="contact-details__item"><strong>Response:</strong> We aim to respond quickly to business inquiries and client requests.</p>
            </div>
          </div>

          <div className="reveal reveal--delay">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container contact-page__faq">
          <SectionHeading
            eyebrow="Before You Reach Out"
            title="Quick answers for prospective clients"
            text="This section makes the contact page more useful for visitors and gives the page more depth for search visibility."
          />
          <div className="faq-list">
            {faqs.slice(0, 3).map((item) => (
              <div className="reveal" key={item.question}>
                <FAQItem {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
