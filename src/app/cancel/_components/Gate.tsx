'use client';

export default function Gate({
  onPickFoundJob, onPickNotYet,
}: { onPickFoundJob: () => void; onPickNotYet: () => void; }) {
  return (
    <>
      <div className="grid gap-2">
        <p className="text-gray-700">Hey mate,</p>
        <h2 className="text-2xl font-semibold leading-snug">Quick one before you go.</h2>
        <p className="text-gray-700">
          Have you found a job yet? Whatever your answer, we just want to help you take the next step.
          With visa support, or by hearing how we can do better.
        </p>
      </div>
      <div className="mt-6 grid gap-3">
        <button className="w-full rounded-lg border px-4 py-3 text-left" onClick={onPickFoundJob}>Yes, I’ve found a job</button>
        <button className="w-full rounded-lg border px-4 py-3 text-left" onClick={onPickNotYet}>Not yet — I’m still looking</button>
      </div>
    </>
  );
}
