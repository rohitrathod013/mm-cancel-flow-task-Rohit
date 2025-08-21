'use client';
import { useState } from 'react';

export default function VisaStep({ onComplete }: { onComplete: (payload:{hasLawyer:'yes'|'no'; visaType:string}) => void }) {
  const [has, setHas] = useState<'yes'|'no'|null>(null);
  const [visa, setVisa] = useState('');
  const ok = !!has && visa.trim().length>0;

  return (
    <>
      <h2 className="text-2xl font-semibold leading-snug">We helped you land the job, now let’s help you secure your visa.</h2>
      <p className="text-gray-700">Is your company providing an immigration lawyer to help with your visa?</p>
      <div className="mt-3 flex gap-3">
        <Toggle active={has==='yes'} onClick={()=>setHas('yes')}>Yes</Toggle>
        <Toggle active={has==='no'} onClick={()=>setHas('no')}>No</Toggle>
      </div>

      <label className="mt-5 grid gap-2">
        <span className="text-sm font-medium">
          {has==='no' ? 'We can connect you with a partner. Which visa would you like to apply for?*' : 'What visa will you be applying for?*'}
        </span>
        <input value={visa} onChange={e=>setVisa(e.target.value)} className="rounded-xl border px-4 py-3" placeholder="Enter visa type…"/>
      </label>

      <div className="mt-6 flex justify-end">
        <button disabled={!ok} onClick={()=>onComplete({hasLawyer:has!, visaType:visa.trim()})} className={`rounded-lg border px-4 py-3 ${!ok?'cursor-not-allowed opacity-50':''}`}>
          Complete cancellation
        </button>
      </div>
    </>
  );
}

function Toggle({active, onClick, children}:{active:boolean; onClick:()=>void; children:React.ReactNode}) {
  return <button onClick={onClick} className={`rounded-lg border px-4 py-2 ${active?'bg-black text-white':'bg-white'}`}>{children}</button>;
}
