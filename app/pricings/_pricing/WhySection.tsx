import WhyMeCard from "@/app/_home/components/WhyMeCard";
import { whyMeData } from "@/app/data/whyMeData";
import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";

export default function WhySection() {
  return (
    <Section aria-labelledby="why-nexmyr-title" className="py-8 md:py-16">
      <div className="space-y-12">
        {/* Introduction */}
        <div className="mb-12 max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Pourquoi Nexmyr ?
          </p>

          <Title
            level={2}
            id="why-nexmyr-title"
            className="text-3xl tracking-tight sm:text-4xl lg:text-5xl text-neutral-800 dark:text-zinc-200"
          >
            Plus qu&apos;un site web,{" "}
            <span className="text-primary">un véritable accompagnement.</span>
          </Title>

          <Subtitle className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Un projet digital ne se résume pas à quelques lignes de code. Je
            privilégie l&apos;écoute, la transparence et des solutions pensées
            pour répondre à vos besoins réels.
          </Subtitle>
        </div>

        {/* Engagements */}
        <ul className="grid gap-2 sm:grid-cols-2">
          {whyMeData.map((item, index) => (
            <li key={item.id}>
              <WhyMeCard item={item} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
