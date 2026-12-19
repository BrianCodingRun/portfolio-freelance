"use client";

import type {
  PricingComparisonConfig,
  PricingComparisonValue,
} from "@/lib/pricings/categories";
import { Check, X } from "lucide-react";
import { useState } from "react";

type PricingComparisonMobileProps = {
  comparison: PricingComparisonConfig;
};

function MobileComparisonValue({ value }: { value: PricingComparisonValue }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-end gap-1.5 text-sm font-medium text-primary">
        <Check aria-label="Inclus" className="size-4 shrink-0" />
      </span>
    ) : (
      <span className="inline-flex items-center justify-end gap-1.5 text-sm text-muted-foreground/60">
        <X aria-label="Non inclus" className="size-4 shrink-0" />
      </span>
    );
  }

  const isExcluded = value.toLowerCase() === "non inclus";

  return (
    <span
      className={`text-right text-sm ${
        isExcluded ? "text-muted-foreground/60" : "font-medium text-foreground"
      }`}
    >
      {value}
    </span>
  );
}

export default function PricingComparisonMobile({
  comparison,
}: PricingComparisonMobileProps) {
  // Sélectionne l'offre centrale par défaut (ex: "Pack Propulsion") s'il y en a 3, sinon la première
  const defaultIndex = comparison.columns.length >= 3 ? 1 : 0;
  const [selectedIndex, setSelectedIndex] = useState<number>(defaultIndex);

  if (comparison.columns.length === 0) return null;

  return (
    <div className="md:hidden">
      {/* Barre d'onglets (Segmented Control) */}
      <div
        role="tablist"
        aria-label="Choisir une formule à comparer"
        className="mb-6 grid rounded-sm border border-border bg-muted/40 p-1"
        style={{
          gridTemplateColumns: `repeat(${comparison.columns.length}, minmax(0, 1fr))`,
        }}
      >
        {comparison.columns.map((column, index) => {
          const isActive = selectedIndex === index;
          // Raccourcit "Pack Vitrine" -> "Vitrine" sur mobile pour gagner de la place
          const shortLabel = column.replace(/^Pack\s+/i, "");

          return (
            <button
              key={column}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIndex(index)}
              className={`min-h-11 rounded-sm px-2 py-2 text-xs font-medium transition-all sm:text-sm ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Carte récapitulative de l'offre sélectionnée */}
      <div
        role="tabpanel"
        className="rounded-sm border border-border bg-card/50 px-4 py-2"
      >
        <div className="border-b border-border py-4">
          <h3 className="text-base font-medium text-foreground">
            {comparison.columns[selectedIndex]}
          </h3>
        </div>

        <dl className="divide-y divide-border">
          {comparison.rows.map((row) => {
            const value = row.values[selectedIndex];

            return (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-4"
              >
                <dt className="text-sm text-foreground/90">{row.label}</dt>
                <dd className="shrink-0">
                  <MobileComparisonValue value={value} />
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
