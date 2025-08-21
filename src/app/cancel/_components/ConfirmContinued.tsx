'use client';
import Shell from './Shell';

const fmt = (c:number)=>`$${(c/100).toFixed(2)}`;

export default function ConfirmContinued({ onBack, newCents }:{ onBack:()=>void; newCents:number }) {
  return (
    <Shell title="Subscription Continued" stepLabel={null} onBack={onBack}>
      <div className="grid gap-3">
        <h2 className="text-2xl font-semibold leading-snug">Great choice, mate!</h2>
        <p className="text-gray-700">You're still on the path to your dream role. Let’s make it happen together!</p>
        <p className="text-gray-700">
          You’ve got <span className="font-medium">XX days</span> left on your current plan. Starting from <span className="font-medium">XX date</span>, your monthly payment will be <span className="font-semibold">{fmt(newCents)}</span>.
        </p>
        <p className="text-gray-700">You can cancel anytime before then.</p>
        <div><a href="/jobs" className="inline-flex rounded-lg bg-black px-4 py-3 text-white">Land your dream role</a></div>
      </div>
    </Shell>
  );
}
