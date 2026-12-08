import Image from "next/image";
import { Fragment } from "react";

import type { UnitFlowCard } from "@/data/projects";

const tagStyles: Record<UnitFlowCard["tone"], string> = {
  blue: "bg-[#eef3fa] text-[#0A4FA8]",
  orange: "bg-[#fdf0e6] text-[#a84a08]",
};

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-[#56B6EA]">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 rotate-90 md:rotate-0">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </div>
  );
}

export function UnitFlowCards({ cards }: { cards: UnitFlowCard[] }) {
  return (
    <div role="list" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch md:gap-4 lg:gap-6">
      {cards.map((card, index) => (
        <Fragment key={card.label}>
          {index > 0 ? <FlowArrow /> : null}
          <div role="listitem" className="flex flex-col rounded-2xl border border-border bg-white p-6 lg:p-8">
            <span className={`self-start rounded-full px-3 py-1 text-small font-medium ${tagStyles[card.tone]}`}>
              {card.tag}
            </span>
            {card.illustration ? (
              <Image
                src={card.illustration.src}
                alt={card.illustration.alt}
                width={card.illustration.width}
                height={card.illustration.height}
                unoptimized
                className="mt-6 h-28 w-full object-contain"
              />
            ) : (
              <div
                role="img"
                aria-label={`${card.value} illustration placeholder`}
                className="mt-6 h-28 w-full rounded-xl border border-dashed border-[#c9d6e8] bg-[#f0f4fa]"
              />
            )}
            <p className="mt-6 text-3xl font-semibold tracking-tight text-text lg:text-4xl">{card.value}</p>
            <h4 className="mt-3 text-body font-medium text-text">{card.label}</h4>
            <p className="mt-1 text-small leading-relaxed text-text-muted">{card.caption}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
