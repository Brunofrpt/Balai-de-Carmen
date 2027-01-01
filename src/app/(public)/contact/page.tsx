import ContactDetails from "@/components/ui/contactDetails";
import SectionIntro from "@/components/ui/sectionIntro";
import ContactForm from "@/components/ui/contactForm";
import Container from "@/components/layout/Container/Container";
import sectionStyles from "@/styles/layout/sections.module.scss";
import styles from "@/styles/pages/contact.module.scss";

export default function ContactPage() {
  return (
    <>
      <section className={`${sectionStyles.section} ${styles.sectionContact}`}>
        <Container className={sectionStyles.sectionContent}>
          <header className={sectionStyles.sectionHeader}>
            <SectionIntro
              label="Contact"
              headingTag="h1"
              title="Parlons"
              titleSpan="de votre projet"
              description="Décrivez-nous votre besoin, nous reviendrons vers vous sous 48 heures ouvrées."
              variant="hero"
            />
          </header>
          <ContactDetails variant="detailed" />
        </Container>
      </section>
      <section className={styles.sectionContact}>
        <Container>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
