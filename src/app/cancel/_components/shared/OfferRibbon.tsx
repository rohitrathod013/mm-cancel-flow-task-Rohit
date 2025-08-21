'use client';

const fmt = (cents: number) => `$${(cents / 100).toFixed(2)}`;

export default function OfferRibbon({
  oldCents,
  newCents,
  onClick,
}: {
  oldCents: number;
  newCents: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="mt-4 inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm"
      aria-label="Accept downsell offer"
    >
      Get 50% off | <span className="line-through">{fmt(oldCents)}</span>{' '}
      <span className="font-semibold">{fmt(newCents)}</span>
    </button>
  );
}
