import React from 'react';
import { Check, Leaf } from 'lucide-react';
import { Link } from '@tanstack/react-router';
interface PlanCard {
  title: string;
  desc: string;
  perks: string[];
  cta: string;
  outlined?: boolean;
}
const planCards: PlanCard[] = [
  {
    title: 'Weekly box, set once',
    desc: 'A rotating box of whatever is best that week, delivered every weekend at 15% off. Set your size and pause a week whenever you need to.',
    perks: ['Curated by farmers', 'Skip or pause any week', '15% off every box'],
    cta: 'Start a subscription',
  },
  {
    title: 'Wholesale for resellers',
    desc: 'Restaurants, grocers and resellers: order by the kilogram with an extra 5% off at 100 kg and above. Dedicated account support.',
    perks: ['Volume pricing tiers', '5% off 100 kg and up', 'Delivery scheduling'],
    cta: 'Request a quote',
    outlined: true,
  },
];
const PlanCardItem: React.FC<{ card: PlanCard }> = ({ card }) => (
  <div className="rounded-xl border border-[#E4E7EB] bg-white p-6 shadow-sm transition-colors hover:shadow-md">
    <div className="flex items-center gap-2">
      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F6E9] text-green">
        <Leaf className="h-4.5 w-4.5" />
      </span>
      <h3 className="text-lg font-black text-[#31353B]">{card.title}</h3>
    </div>
    <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{card.desc}</p>
    <ul className="mt-5 space-y-2.5">
      {card.perks.map((line: string) => (
        <li key={line} className="flex items-center gap-2 text-sm text-[#6B7280]">
          <span aria-hidden="true" className="flex h-4 w-4 shrink-0 items-center justify-center text-green">
            <Check className="h-3.5 w-3.5" />
          </span>
          {line}
        </li>
      ))}
    </ul>
    <Link to="/"
      aria-label={card.cta}
      className={`mt-7 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${card.outlined ? 'border border-[#E4E7EB] text-[#31353B] hover:bg-[#F3F4F5]' : 'bg-green text-white hover:bg-green/90'}`}
    >
      {card.cta}
    </Link>
  </div>
);
const SubscriptionBand: React.FC = () => (
  <section id="subscriptions" aria-label="Subscriptions and wholesale" className="bg-[#F3F4F5] px-4 py-10 scroll-mt-24">
    <div className="mx-auto max-w-7xl">
      <div className="rounded-xl border border-[#E4E7EB] bg-white p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {planCards.map((card: PlanCard) => (
            <PlanCardItem key={card.title} card={card} />
          ))}
        </div>
      </div>
    </div>
  </section>
);
export default SubscriptionBand;
