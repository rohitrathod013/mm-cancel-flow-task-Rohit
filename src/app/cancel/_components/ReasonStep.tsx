'use client';
import OfferRibbon from './shared/OfferRibbon';
import { useEffect, useState } from 'react';

export default function ReasonStep({
  foundJobMode = false,
  showOffer = false,
  priceOld,
  priceNew,
  onOfferClick,
  onSubmit,
}: {
  foundJobMode?: boolean;
  showOffer?: boolean;
  priceOld?: number;
  priceNew?: number;
  onOfferClick?: () => void;
  onSubmit: (reason: string) => void;
}) {
  const [type, setType] = useState<'too_expensive'|'platform_not_helpful'|'not_enough_jobs'|'decided_not_to_move'|'other'|null>(foundJobMode ? 'other' : null);
  const [details, setDetails] = useState('');
  const [maxUsd, setMaxUsd] = useState<number|undefined>();

  useEffect(()=>{ if(foundJobMode){ setDetails(''); }},[foundJobMode]);

  const needText = type && type!=='too_expensive';
  const ok = (type==='too_expensive' && (maxUsd ?? 0) > 0) || (needText && details.trim().length>=25);

  return (
    <>
      <h2 className="text-2xl font-semibold leading-snug">
        {foundJobMode ? 'What’s one thing you wish we could’ve helped you with?' : 'What’s the main reason for cancelling?'}
      </h2>
      {!foundJobMode && <p className="text-gray-700">Please take a minute to let us know why:</p>}

      {!foundJobMode && (
        <div className="grid gap-3">
          {['too_expensive','platform_not_helpful','not_enough_jobs','decided_not_to_move','other'].map(r => (
            <label key={r} className="flex items-center gap-2">
              <input type="radio" checked={type===r} onChange={()=>setType(r as any)} />
              <span className="capitalize">{r.replaceAll('_',' ')}</span>
            </label>
          ))}
        </div>
      )}

      {type==='too_expensive' && (
        <label className="grid gap-2">
          <span className="text-sm font-medium">What’s the max you’d pay per month?*</span>
          <div className="flex items-center gap-2">
            <span className="rounded-md border bg-gray-50 px-3 py-3">$</span>
            <input inputMode="numeric" pattern="[0-9]*" value={maxUsd ?? ''} onChange={(e)=>setMaxUsd(Number(e.target.value||0))} className="w-32 rounded-xl border px-4 py-3" placeholder="e.g., 15"/>
          </div>
        </label>
      )}

      {(!foundJobMode && needText) || foundJobMode ? (
        <label className="grid gap-1">
          <span className="text-sm font-medium">
            {foundJobMode
              ? 'We’re always looking to improve — your thoughts can help others.*'
              : type==='platform_not_helpful' ? 'What can we change to make the platform more helpful?*'
              : type==='not_enough_jobs' ? 'In which way can we make the jobs more relevant?*'
              : type==='decided_not_to_move' ? 'What changed for you to decide to not move?*'
              : 'What would have helped you the most?*'}
          </span>
          <textarea value={details} onChange={e=>setDetails(e.target.value)} className="min-h-28 rounded-xl border px-4 py-3" placeholder="Min 25 characters"/>
          <div className={`text-xs ${(details.trim().length>=25)?'text-gray-500':'text-red-600'}`}>{details.trim().length}/25</div>
        </label>
      ) : null}

      {showOffer && priceOld!=null && priceNew!=null && onOfferClick && (
        <OfferRibbon oldCents={priceOld} newCents={priceNew} onClick={onOfferClick}/>
      )}

      <div className="mt-4 flex justify-end">
        <button disabled={!ok} onClick={()=>onSubmit(type==='too_expensive' ? JSON.stringify({type,maxUsd}) : (foundJobMode?details:details))} className={`rounded-lg border px-4 py-3 ${!ok?'cursor-not-allowed opacity-50':''}`}>
          {foundJobMode ? 'Continue' : 'Complete cancellation'}
        </button>
      </div>
    </>
  );
}
