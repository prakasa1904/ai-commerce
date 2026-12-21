import { Check } from 'lucide-react';
const guarantees = [
  {
    head: 'Picked at first light',
    desc: 'The seller harvests the morning of your order — nothing from a warehouse shelf.',
  },
  {
    head: 'Free delivery, same day',
    desc: 'From the farm to your doorstep the same afternoon. We only work with growers nearby.',
  },
  {
    head: 'Packed to order',
    desc: 'No middlemen, no pre-packed boxes. Your bundle is tied and weighed when you buy.',
  },
];
const FarmGuaranteeSection = () => (
  <section aria-label="Why shop farm fresh" className="mt-2 overflow-hidden rounded-xl border border-[#E4E7EB] bg-white lg:bg-[#F9FAFB]">
    <div className="flex flex-col gap-6 p-5 lg:p-6">
      <div className="max-w-2xl">
        <h2 className="text-lg font-black text-[#31353B]">Why people buy from the field</h2>
        <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
          A stall is a promise between a farmer and a cook. Here&rsquo;s what that means on every order.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {guarantees.map((g) => (
          <li key={g.head} className="flex gap-3">
            <span aria-hidden="true" className="shrink-0 flex h-8 w-8 items-center justify-center rounded bg-[#E8F6E9] text-green">
              <Check className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#31353B]">{g.head}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-[#9CA3AF]">{g.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
export default FarmGuaranteeSection;
