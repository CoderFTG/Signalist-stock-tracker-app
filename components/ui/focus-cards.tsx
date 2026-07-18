"use client";

import React, { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type FocusCard = {
  title: string;
  /** Optional background image. When omitted, a branded gradient is used. */
  src?: string;
  /** Optional supporting copy revealed on hover. */
  description?: string;
  /** Optional icon badge (e.g. a lucide-react icon). */
  icon?: LucideIcon;
};

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: FocusCard;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => {
    const Icon = card.icon;
    const isActive = hovered === index;

    return (
      <div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        className={cn(
          "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
          hovered !== null && !isActive && "blur-sm scale-[0.98]"
        )}
      >
        {card.src ? (
          <img
            src={card.src}
            alt={card.title}
            className="object-cover absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-neutral-800 via-neutral-900 to-black" />
        )}

        {Icon && (
          <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500 ring-1 ring-yellow-500/20">
            <Icon className="h-5 w-5" />
          </div>
        )}

        <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-linear-to-t from-black/80 via-black/30 to-transparent p-6">
          <h3 className="text-xl font-semibold text-neutral-50 md:text-2xl">
            {card.title}
          </h3>
          {card.description && (
            <p
              className={cn(
                "text-sm leading-relaxed text-neutral-300 transition-all duration-300 ease-out",
                isActive
                  ? "max-h-40 translate-y-0 opacity-100"
                  : "max-h-0 translate-y-2 overflow-hidden opacity-0"
              )}
            >
              {card.description}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Card.displayName = "Card";

export function FocusCards({ cards }: { cards: FocusCard[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
