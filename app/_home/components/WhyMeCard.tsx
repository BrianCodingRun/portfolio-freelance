import type { WhyMeItem } from "@/app/data/whyMeData";

export default function WhyMeCard({
  item,
  index,
}: {
  item: WhyMeItem;
  index: number;
}) {
  const Icon = item.icon;

  return (
    <article className="flex h-full flex-col rounded-sm border border-border bg-secondary/50 p-6 transition-colors hover:bg-secondary/80 md:p-8">
      {/* Numéro + icône */}
      <div className="flex items-start justify-between">
        <span className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs font-semibold text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <Icon className="size-6 text-muted-foreground" aria-hidden="true" />
      </div>

      {/* Titre + description */}
      <h3 className="mt-6 text-balance text-xl font-semibold tracking-tight md:text-2xl">
        {item.title}
      </h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        {item.description}
      </p>
    </article>
  );
}
