'use client';

const fmt = (c: number) => `$${(c/100).toFixed(2)}`;

export default function OfferStep({
  priceOld, priceNew, onAccept, onSkip,
}: { priceOld:number; priceNew:number; onAccept:()=>void; onSkip:()=>void }) {
  return (
    <>
      <div className="grid gap-3">
        <h2 className="text-2xl font-semibold leading-snug">We built this to help you land the job, this makes it a little easier.</h2>
        <p className="text-gray-700">We’ve been there and we’re here to help you.</p>
      </div>
      <div className="mt-2 rounded-2xl border p-5">
        <p className="font-medium">Here’s 50% off until you find a job.</p>
        <div className="mt-2 text-2xl">
          <span className="font-semibold">{fmt(priceNew)}</span>
          <span className="mx-2 text-gray-400 line-through">{fmt(priceOld)}</span>
          <span className="text-base text-gray-600 align-middle">/month</span>
        </div>
        <div className="mt-4 flex gap-3">
          <button onClick={onAccept} className="rounded-lg bg-black px-4 py-3 text-white">Get 50% off</button>
          <button onClick={onSkip} className="rounded-lg border px-4 py-3">No thanks</button>
        </div>
        <p className="mt-2 text-sm text-gray-600">You won’t be charged until your next billing date.</p>
      </div>
    </>
  );
}
