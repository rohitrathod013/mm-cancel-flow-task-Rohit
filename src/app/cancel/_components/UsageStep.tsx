'use client';
import { OfferRibbon, PillGroup } from './shared';

export default function UsageStep({
  foundJobMode = false,
  showOffer = false,
  priceOld,
  priceNew,
  onOfferClick,
  onContinue,
}: {
  foundJobMode?: boolean;
  showOffer?: boolean;
  priceOld?: number;
  priceNew?: number;
  onOfferClick?: () => void;
  onContinue: () => void;
}) {
  // local UI-only state
  const [applied, setApplied] = useState<string | null>(null);
  const [emailed, setEmailed] = useState<string | null>(null);
  const [interviewed, setInterviewed] = useState<string | null>(null);
  const [foundWithMM, setFoundWithMM] = useState<'yes'|'no'|null>(null);

  return (
    <>
      {foundJobMode ? (
        <>
          <h2 className="text-2xl font-semibold leading-snug">Congrats on the new role!</h2>
          <p className="text-gray-700">Did you find this job with MigrateMate?</p>
          <div className="mt-3 flex gap-3">
            <Toggle active={foundWithMM==='yes'} onClick={()=>setFoundWithMM('yes')}>Yes</Toggle>
            <Toggle active={foundWithMM==='no'} onClick={()=>setFoundWithMM('no')}>No</Toggle>
          </div>
        </>
      ) : (
        <h2 className="text-2xl font-semibold leading-snug">Help us understand how you were using Migrate Mate.</h2>
      )}

      <div className="mt-4 grid gap-5">
        <PillGroup label="How many roles did you apply for through Migrate Mate?" opts={['0','1-5','6-20','20+']} value={applied} onPick={setApplied}/>
        <PillGroup label="How many companies did you email directly?" opts={['0','1-5','6-20','20+']} value={emailed} onPick={setEmailed}/>
        <PillGroup label="How many different companies did you interview with?" opts={['0','1-2','3-5','5+']} value={interviewed} onPick={setInterviewed}/>
      </div>

      {showOffer && priceOld!=null && priceNew!=null && onOfferClick && (
        <OfferRibbon oldCents={priceOld} newCents={priceNew} onClick={onOfferClick}/>
      )}

      <div className="mt-4 flex justify-end">
        <button onClick={onContinue} className="rounded-lg border px-4 py-3">Continue</button>
      </div>
    </>
  );
}

import { useState } from 'react';
function Toggle({active, onClick, children}:{active:boolean; onClick:()=>void; children:React.ReactNode}) {
  return <button onClick={onClick} className={`rounded-lg border px-4 py-2 ${active?'bg-black text-white':'bg-white'}`}>{children}</button>;
}
