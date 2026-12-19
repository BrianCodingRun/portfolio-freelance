import type { FAQItem } from "@/lib/faq";

import Column from "@/components/Column";
import Section from "@/components/Section";
import Subtitle from "@/components/Subtitle";
import Title from "@/components/Title";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FAQSectionProps = {
  items: FAQItem[];
  description?: string;
};

export default function FAQSection({
  items,
  description = "Tout ce que vous devez savoir avant de démarrer votre projet web avec moi.",
}: FAQSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Section>
      <Column>
        <div className="text-center md:mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="max-sm:text-xs 2xl:text-lg text-base text-primary uppercase tracking-widest font-semibold">
              Questions fréquentes
            </span>
          </div>

          <Title
            level={2}
            className="max-sm:text-3xl 2xl:text-3xl text-5xl text-neutral-800 dark:text-zinc-200 md:leading-snug leading-tight max-w-xl mx-auto"
          >
            Des réponses à vos <span className="text-primary">questions.</span>
          </Title>

          <Subtitle className="max-sm:text-base 2xl:text-xl text-xl leading-relaxed sm:max-w-lg sm:mx-auto">
            {description}
          </Subtitle>
        </div>
        <Accordion className="md:mx-auto w-full md:max-w-4xl my-4 md:my-8">
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-border"
            >
              <AccordionTrigger className="py-4 text-left text-base font-medium leading-relaxed hover:no-underline md:py-5 md:text-lg [&>svg]:text-primary cursor-pointer">
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                className="
                      pb-6
                      pr-4
                      text-left
                      text-sm
                      leading-relaxed
                      text-muted-foreground
                      md:pb-7
                      md:pr-12
                      md:text-base
                    "
              >
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Column>
    </Section>
  );
}
