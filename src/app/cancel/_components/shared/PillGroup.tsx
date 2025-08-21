'use client';

export default function PillGroup({
  label,
  opts,
  value,
  onPick,
}: {
  label: string;
  opts: string[];
  value: string | null;
  onPick: (v: string) => void;
}) {
  return (
    <div className="grid gap-2">
      <div className="text-sm font-medium">{label}</div>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={o}
            onClick={() => onPick(o)}
            className={`rounded-full border px-3 py-2 text-sm ${
              value === o ? 'bg-black text-white' : 'bg-white'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
