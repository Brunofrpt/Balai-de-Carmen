import type { CSSProperties } from "react";
import { prestations } from "@/data/prestations";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container/Container";
import styles from "@/styles/pages/prestation-detail.module.scss";
import sectionStyles from "@/styles/layout/sections.module.scss";
import SectionIntro from "@/components/ui/sectionIntro";
import ButtonLink from "@/components/ui/buttonLink";
import ServiceCards from "@/components/ui/servicesCards";

type PrestationDetailProps = {
  params: Promise<{ slug: string }>;
};
type HeroStyle = CSSProperties & {
  "--hero-image": string;
};

export default async function PrestationDetail({
  params,
}: PrestationDetailProps) {
  const routeParams = await params;

  const prestationCourante = prestations.find(
    (prestation) => prestation.slug === routeParams.slug,
  );
  if (prestationCourante === undefined) {
    notFound();
  }

  const autresPrestations = prestations.filter(
    (prestation) => prestation.slug !== routeParams.slug,
  );

  const heroStyle: HeroStyle = {
    "--hero-image": `url(${prestationCourante.src})`,
  };

  return (
    //------------------------------------- hero section -----------------------------------------//

    <>
      <section className={`${styles.heroSection} `} style={heroStyle}>
        <Container className={sectionStyles.sectionContent}>
          <ButtonLink href="/services" variant="text" arrowDirection="left">
            Tous nos services
          </ButtonLink>
          <SectionIntro
            label="NOS PRESTATIONS"
            title={prestationCourante.heroTitle}
            titleSpan={prestationCourante.heroTitleSpan}
            description={prestationCourante.descriptionCard}
            headingTag="h1"
          />
        </Container>
      </section>

      {/*------------------------------------- section description de la prestation -----------------------------------------*/}

      <section
        className={`${sectionStyles.section} ${styles.detailPrestation}`}
      >
        <Container
          className={`${sectionStyles.sectionContent} ${styles.detailPrestationContent}`}
        >
          <header className={sectionStyles.sectionHeader}>
            <SectionIntro
              label="NOTRE APPROCHE"
              title="Un savoir-faire"
              titleSpan="sur mesure"
              headingTag="h2"
              description={prestationCourante.detailDescription}
            />
            <ButtonLink href="/contact">Demander un devis</ButtonLink>
          </header>
          <div className={styles.includedPrestations}>
            <h3 className={styles.includedSubTitle}>
              {" "}
              Ce que comprend la prestation
            </h3>
            <ul className={styles.prestationsIncluses} role="list">
              {prestationCourante.includedItems.map((prestationsIncluses) => (
                <li key={prestationsIncluses} className={styles.includedItem}>
                  <svg
                    className={styles.includedItemIcon}
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="12" stroke="none" />
                    <path d="m16 9-5.5 5.5L8 12" />
                  </svg>
                  <span>{prestationsIncluses}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/*------------------------------------- section autres prestations -----------------------------------------*/}
      <section
        className={`${sectionStyles.section} ${styles.autresPrestations}`}
      >
        <Container
          className={`${sectionStyles.sectionContent} ${styles.autresPrestationsContent}`}
        >
          <header className={sectionStyles.sectionHeader}>
            <SectionIntro
              label="DÉCOUVREZ AUSSI"
              title="Nos autres"
              titleSpan="prestations"
            />
          </header>
          <ul className={styles.servicesList} role="list">
            {autresPrestations.map((prestation) => (
              <ServiceCards
                key={prestation.slug}
                href={`/services/${prestation.slug}`}
                src={prestation.src}
                alt={prestation.alt}
                width={prestation.width}
                height={prestation.height}
                title={prestation.title}
                descriptionCard={prestation.descriptionCard}
                headingTag="h3"
                sizes="auto, (min-width: 768px) min(calc(((100vw - 72px) / 2) - 2px), 434px), min(calc(100vw - 50px), 570px)"
              />
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
