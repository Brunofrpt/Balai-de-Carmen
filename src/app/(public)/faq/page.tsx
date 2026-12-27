import SectionIntro from "@/components/ui/sectionIntro";
import ButtonLink from "@/components/ui/buttonLink";
import Container from "@/components/layout/Container/Container";
import sectionStyles from "@/styles/layout/sections.module.scss";
import styles from "@/styles/pages/faq.module.scss";

export default function FaqPage() {
  return (
    <section className={styles.faq}>
      <Container className={sectionStyles.sectionContent}>
        <header
          className={`${sectionStyles.sectionHeader} ${styles.sectionHeader}`}
        >
          <SectionIntro
            label="FAQ"
            title="Questions"
            titleSpan="fréquentes"
            description="Les réponses aux questions les plus fréquemment posées."
            headingTag="h1"
            variant="hero"
          />
        </header>
        <section className={styles.faqBloc}>
          <h2 className={styles.faqBlocTitle}>Nos prestations</h2>
          <div className={styles.faqQuestions}>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Quels types de lieux sont entretenus par Le Balai de Carmen ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Le Balai de Carmen entretient les parties communes de
                copropriétés, les bureaux et tous types de locaux professionnels
                à Paris et en Île-de-France.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Assurez-vous la sortie et la rentrée des containers à ordures ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Oui. Nous sortons et rentrons les containers aux jours de
                collecte, selon le calendrier de la Ville de Paris, et nettoyons
                régulièrement le local poubelles.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Proposez-vous des prestations ponctuelles ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Oui : nettoyage haute pression (Kärcher), vitrification et
                cristallisation de marbre à la monobrosse, shampouinage de
                moquettes, remise en état après travaux et débarras de caves ou
                locaux.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Prenez-vous en charge le remplacement des ampoules ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Oui, nous remplaçons également les ampoules dans le cadre d’un
                contrat d’entretien pour un immeuble ou un local professionnel.
                Les ampoules sont facturées en supplément.
              </p>
            </details>
          </div>
        </section>
        <section className={styles.faqBloc}>
          <h2 className={styles.faqBlocTitle}>Fonctionnement</h2>
          <div className={styles.faqQuestions}>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                À quelle fréquence intervenez-vous ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                La fréquence est définie selon le besoin : quotidienne,
                plusieurs fois par semaine, hebdomadaire ou ponctuelle.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Intervenez-vous en dehors des heures de bureau ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Oui, nos équipes peuvent intervenir avant l’ouverture, après la
                fermeture ou pendant vos horaires, pour ne pas perturber votre
                activité.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Qui fournit le matériel et les produits d’entretien ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Selon votre préférence, vous pouvez fournir le matériel et les
                produits d’entretien ou nous en confier la fourniture. Dans ce
                dernier cas, un forfait fournitures s’ajoute à la prestation.
              </p>
            </details>
          </div>
        </section>
        <section className={styles.faqBloc}>
          <h2 className={styles.faqBlocTitle}>Devis et tarifs</h2>
          <div className={styles.faqQuestions}>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Comment obtenir un devis ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>
                Remplissez le formulaire de contact : nous vous répondons sous
                72 heures ouvrées et pouvons organiser une visite pour établir
                un devis gratuit et sur mesure.
              </p>
            </details>
            <details className={styles.faqItem}>
              <summary className={styles.questions}>
                Le devis est-il gratuit ?
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.faqIcon}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </summary>
              <p>Oui, le devis est gratuit et sans engagement.</p>
            </details>
          </div>
        </section>
        <footer className={styles.cta}>
          Vous ne trouvez pas votre réponse ?
          <ButtonLink href="/contact">Nous contacter</ButtonLink>
        </footer>
      </Container>
    </section>
  );
}
