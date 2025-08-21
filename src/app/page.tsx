'use client';

import { useEffect, useState } from 'react';
import type { Variant, Flow } from './cancel/_components/types';

import Shell from './cancel/_components/Shell';
import Gate from './cancel/_components/Gate';
import OfferStep from './cancel/_components/OfferStep';
import UsageStep from './cancel/_components/UsageStep';
import ReasonStep from './cancel/_components/ReasonStep';
import VisaStep from './cancel/_components/VisaStep';
import ConfirmContinued from './cancel/_components/ConfirmContinued';
import ConfirmCancelled from './cancel/_components/ConfirmCancelled';

type IDs = { cancellationId?: string; subscriptionId?: string };

export default function Page() {
  const [showCancel, setShowCancel] = useState(false);
  return showCancel ? (
    <CancelFlow onBackToProfile={() => setShowCancel(false)} />
  ) : (
    <ProfileView onStartCancel={() => setShowCancel(true)} />
  );
}

/* ---------- Profile (trimmed) ---------- */
function ProfileView({ onStartCancel }: { onStartCancel: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-3xl px-4">
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
              <div className="flex gap-3">
                <button className="rounded-lg bg-[#8952fc] px-4 py-2 text-sm font-medium text-white hover:bg-[#7b40fc]">Back to jobs</button>
                <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700">Sign out</button>
              </div>
            </div>
          </div>
          <div className="px-6 py-6">
            <button
              onClick={onStartCancel}
              className="w-full rounded-lg border border-red-200 bg-white px-4 py-3 text-red-600 hover:border-red-300 hover:bg-red-50"
            >
              Cancel Migrate Mate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cancel Flow controller ---------- */
function CancelFlow({ onBackToProfile }: { onBackToProfile: () => void }) {
  const [csrf, setCsrf] = useState('');
  const [variant, setVariant] = useState<Variant>('A');
  const [flow, setFlow] = useState<Flow>('Gate');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [ids, setIds] = useState<IDs>({});
  const [price, setPrice] = useState({ old: 2500, New: 1250 });
  const [accepted, setAccepted] = useState(false);
  const [done, setDone] = useState<'continued' | 'cancelled' | null>(null);

  // init: csrf then A/B + cancellation row
  useEffect(() => {
    fetch('/api/csrf').then(r => r.json()).then(d => setCsrf(d.token));
  }, []);
  useEffect(() => {
    if (!csrf) return;
    (async () => {
      const r = await fetch('/api/cancel/init', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-csrf': csrf },
        body: JSON.stringify({}),
      });
      const d = await r.json();
      if (d.error) return console.error(d.error);
      setVariant(d.variant);
      setIds({ cancellationId: d.cancellationId, subscriptionId: d.subscriptionId });
      setPrice({ old: d.priceCents, New: d.discountedCents });
    })();
  }, [csrf]);

  const back = () => {
    if (flow === 'Gate') return onBackToProfile();
    if (step === 1) { setFlow('Gate'); return; }
    setStep(s => ((s - 1) as 1 | 2 | 3));
  };

  const acceptOffer = async () => {
    if (!ids.cancellationId) return;
    await fetch('/api/cancel/accept', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-csrf': csrf },
      body: JSON.stringify({ cancellationId: ids.cancellationId })
    });
    setAccepted(true);
    setDone('continued');
  };

  const completeCancellation = async (reason: string) => {
    if (!ids.cancellationId || !ids.subscriptionId) return;
    await fetch('/api/cancel/reason', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-csrf': csrf },
      body: JSON.stringify({ cancellationId: ids.cancellationId, subscriptionId: ids.subscriptionId, reason })
    });
    setDone('cancelled');
  };

  /* Finals */
  if (done === 'continued') {
    return <ConfirmContinued onBack={onBackToProfile} newCents={price.New} />;
  }
  if (done === 'cancelled') {
    return <ConfirmCancelled onBack={onBackToProfile} flow={flow} />;
  }

  /* Gate & steps (Figma) */
  return (
    <Shell title="Subscription Cancellation" stepLabel={flow === 'Gate' ? null : `Step ${step} of 3`} onBack={back}>
      {flow === 'Gate' && (
        <Gate
          onPickFoundJob={() => { setFlow('FoundJob'); setStep(1); }}
          onPickNotYet={() => { setFlow('NotYet'); setStep(variant === 'B' ? 1 : 2); }}
        />
      )}

      {flow === 'NotYet' && step === 1 && variant === 'B' && (
        <OfferStep priceOld={price.old} priceNew={price.New} onAccept={acceptOffer} onSkip={() => setStep(2)} />
      )}

      {flow === 'NotYet' && step === 2 && (
        <UsageStep
          showOffer={variant === 'B'}
          priceOld={price.old}
          priceNew={price.New}
          onOfferClick={acceptOffer}
          onContinue={() => setStep(3)}
        />
      )}

      {flow === 'NotYet' && step === 3 && ids.cancellationId && ids.subscriptionId && (
        <ReasonStep
          showOffer={variant === 'B'}
          priceOld={price.old}
          priceNew={price.New}
          onOfferClick={acceptOffer}
          onSubmit={(reason) => completeCancellation(reason)}
        />
      )}

      {flow === 'FoundJob' && step === 1 && (
        <UsageStep
          foundJobMode
          onContinue={() => setStep(2)}
        />
      )}

      {flow === 'FoundJob' && step === 2 && (
        <ReasonStep
          foundJobMode
          onSubmit={() => setStep(3)}
        />
      )}

      {flow === 'FoundJob' && step === 3 && (
        <VisaStep onComplete={(payload) => completeCancellation(JSON.stringify(payload))} />
      )}
    </Shell>
  );
}
