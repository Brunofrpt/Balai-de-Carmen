import Container from "@/components/layout/Container/Container";
import SectionIntro from "@/components/ui/sectionIntro";
import ButtonLink from "@/components/ui/buttonLink";
import sectionStyles from "@/styles/layout/sections.module.scss";
import styles from "@/styles/pages/a-propos.module.scss";
import Image from "next/image";

export default function AProposPage() {
  return (
    <section className={`${sectionStyles.section} ${styles.aPropos}`}>
      <Container
        className={`${sectionStyles.sectionContent} ${styles.aProposContainer}`}
      >
        <header className={`${sectionStyles.sectionHeader} `}>
          <SectionIntro
            label="À PROPOS"
            title="Une histoire"
            titleSpan="de famille"
            description={`Derrière Le Balai de Carmen, il y a un prénom, une famille et une belle aventure qui s’écrit depuis 2009.

            À l’origine, Carmen et son mari font vivre l’entreprise à deux. Du nettoyage des immeubles aux rendez-vous clients, ils s’occupent de tout. Au fil des années, leurs enfants et leurs proches prennent à leur tour part à l’aventure, faisant du Balai de Carmen une véritable entreprise familiale.

            Aujourd’hui, nous prenons soin des copropriétés et des espaces professionnels parisiens avec le même esprit : le goût du travail bien fait, l’attention portée aux petits détails et le plaisir des relations humaines.

            Chez nous, vous échangez directement avec notre famille. Nous prenons le temps de connaître vos lieux, vos habitudes et vos attentes. Une proximité à laquelle nous tenons et qui fait, depuis toujours, notre différence.

            Certains de nos clients nous font confiance depuis nos premières années. Une fidélité dont nous sommes fiers et qui témoigne de notre façon de travailler.`}
            descriptionClassName={styles.description}
            headingTag="h1"
            variant="hero"
          />
          <ButtonLink href="/contact" variant="dark">
            Nous rencontrer
          </ButtonLink>
        </header>
        <div className={styles.blocImage}>
          <Image
            className={styles.facadeImg}
            src="/copro2.webp"
            alt="façade d'immeuble haussmannien"
            width={1920}
            height={1080}
            sizes="(min-width: 1300px) 1320px, (min-width: 768px) calc((50vw - 56px) * 20 / 9), calc((100vw - 48px) * 20 / 9)"
            loading="eager"
          />
        </div>
      </Container>
      <footer className={styles.highlights}>
        <Container
          className={`${sectionStyles.sectionContent} ${styles.highlightsContainer}`}
        >
          <ul className={styles.highlightsList} role="list">
            <li>
              <p className={styles.highlightsItem}>
                <span>Depuis</span>
                <span className={styles.highlightsItemLabel}>2009</span>
                <span>à votre service</span>
              </p>
            </li>
            <li>
              <p className={styles.highlightsItem}>
                <span>Entreprise</span>
                <span className={styles.highlightsItemLabel}>100%</span>
                <span>Parisienne</span>
              </p>
            </li>
            <li>
              <p className={styles.highlightsItem}>
                <span>Une équipe</span>
                <span className={styles.highlightsItemLabel}>100%</span>
                <span>engagée</span>
              </p>
            </li>
          </ul>
        </Container>
      </footer>
    </section>
  );
}
