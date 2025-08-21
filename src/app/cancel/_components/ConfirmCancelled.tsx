'use client';
import Shell from './Shell';
import type { Flow } from './types';

export default function ConfirmCancelled({ onBack, flow }:{ onBack:()=>void; flow:Flow }) {
  const found = flow==='FoundJob';
  return (
    <Shell title="Subscription Cancelled" stepLabel="Completed" onBack={onBack}>
      <div className="grid gap-4">
        <h2 className="text-2xl font-semibold">{found ? 'All done, your cancellation’s been processed.' : 'Sorry to see you go, mate.'}</h2>
        <p className="text-gray-700">
          {found ? 'We’re stoked to hear you’ve landed a job and sorted your visa. Big congrats from the team.' : 'Thanks for being with us, and you’re always welcome back.'}
        </p>
        {!found && (
          <>
            <p className="text-gray-700">Your subscription is set to end on <span className="font-medium">XX date</span>. You’ll still have full access until then. No further charges after that.</p>
            <p className="text-gray-700">Changed your mind? You can reactivate anytime before your end date.</p>
            <div><a href="/jobs" className="inline-flex rounded-lg border px-4 py-3">Back to Jobs</a></div>
          </>
        )}
        {found && <div><a href="/profile" className="inline-flex rounded-lg border px-4 py-3">Finish</a></div>}
      </div>
    </Shell>
  );
}
