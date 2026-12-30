import React from 'react';
import { PRICING_PLAN } from '@/data/pricing';
import { useLocalPrice } from '@/lib/useLocalPrice';

interface ConceptPricingProps {
  scrollProgress: number;
  onPurchaseClick: () => void;
  className?: string;
}

/**
 * ConceptPricing
 * 
 * Renders the bottom-right minimal pricing prompt (> price in the visitor's local currency / 30 days), value proposition,
 * and Stripe checkout trigger button. Always fully visible, no scroll-triggered reveal.
 */
export function ConceptPricing({
  onPurchaseClick,
  className = '',
}: ConceptPricingProps) {
  const localPrice = useLocalPrice(PRICING_PLAN.price, PRICING_PLAN.currency);
  const NOTE_PRICE = `${localPrice} / 30 days`;
  const NOTE_BODY = "you get the full desktop app, unlimited usage and\nyou officially become a boner";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onPurchaseClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPurchaseClick();
        }
      }}
      className={`cursor-target group relative xl:absolute xl:right-14 xl:bottom-6 self-end flex flex-col items-start text-left max-w-md lg:max-w-xl gap-3 z-10 sm:mr-16 md:mr-24 lg:mr-36 xl:mr-24 pb-4 sm:pb-6 lg:pb-4 xl:pb-10 cursor-pointer select-none transition-opacity focus:outline-none ${className}`}
      aria-label="Purchase Backbone 30-day access"
    >
      {/* Soft shadow so the text stays readable over the collage (same trick as ConceptHeadline) */}
      <div
        className="absolute -inset-x-8 -top-1 -bottom-6 pointer-events-none rounded-[30%] bg-black/80 blur-2xl"
        aria-hidden="true"
      />

      {/* Level 0: Price Prompt */}
      <div className="relative min-h-[2rem] flex items-center gap-2 font-mono text-lg sm:text-xl md:text-2xl text-white tracking-wide">
        <span className="text-red-500 font-bold group-hover:translate-x-0.5 transition-transform">&gt;</span>
        <span className="font-medium">{NOTE_PRICE}</span>
      </div>

      {/* Level 1: Value Proposition (Indented Body with Monospace Code Font) */}
      <div className="relative flex flex-col gap-3 pl-4 sm:pl-5">
        <p className="font-mono text-xs sm:text-[13px] md:text-[14px] text-zinc-200 group-hover:text-white transition-colors leading-relaxed max-w-md whitespace-pre-line font-normal tracking-tight">
          {NOTE_BODY}
        </p>
        <ul className="flex flex-col gap-1 font-mono text-xs sm:text-[13px] md:text-[14px] text-zinc-200 leading-relaxed tracking-tight">
          {PRICING_PLAN.dealNotes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="text-red-500 font-bold" aria-hidden="true">-</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Level 0: Action Button (Aligned flush with > prompt) — heaviest element in the block */}
      <div className="relative pt-1">
        <div className="font-mono text-lg sm:text-2xl font-bold lowercase tracking-wider whitespace-nowrap bg-red-500 text-black group-hover:bg-white transition-colors rounded px-3 py-2 flex items-center gap-3">
          <span>$ get-access --30d</span>
          <span className="text-xs sm:text-sm font-normal border border-black rounded px-2 py-0.5 select-none">
            &crarr; enter
          </span>
        </div>
      </div>
    </div>
  );
}
