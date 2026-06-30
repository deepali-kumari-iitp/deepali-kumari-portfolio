import SectionTitle from "../../components/SectionTitle/SectionTitle";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-32"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">

        <SectionTitle
          number="09"
          title="Let's Build Something Amazing"
          description="Whether you have an internship opportunity, a collaboration idea, or simply want to connect, I'd love to hear from you."
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-2">

          <ContactInfo />

          <ContactForm />

        </div>

      </div>
    </section>
  );
};

export default Contact;