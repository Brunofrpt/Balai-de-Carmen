import { prestations } from "@/data/prestations";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container/Container";
import sectionStyles from "@/styles/layout/sections.module.scss";

type PrestationDetailProps = {
  params: Promise<{ slug: string }>;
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

  return (
    <section>
      <Container className={sectionStyles.sectionContent}>
        <h1>{prestationCourante.title}</h1>
      </Container>
    </section>
  );
}
