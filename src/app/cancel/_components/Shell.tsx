'use client';
import Image from 'next/image';

export default function Shell({
  title,
  stepLabel,
  onBack,
  children,
}: {
  title: string;
  stepLabel: string | null;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <div className="relative h-48 w-full sm:h-56">
        <Image
          src="/images/empire-state.jpg"    
          alt="New York skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* top-right: step + avatar */}
        <div className="relative mx-auto flex h-full max-w-3xl items-end justify-between px-4 pb-4">
          <div className="text-white">
            <div className="text-xs/5 opacity-90">{title}</div>
            {/* keep spacing consistent when no step label */}
            <div className={`text-xs/5 ${stepLabel ? 'opacity-90' : 'opacity-0 select-none'}`}>
              {stepLabel || '.'}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {stepLabel && <div className="text-xs text-white/90">{stepLabel}</div>}
            <div className="flex items-center gap-2">
              <Image
                src="/images/mihailo-profile.jpeg"  
                alt="Mihailo — Migrate Mate"
                width={36}
                height={36}
                className="rounded-full ring-1 ring-white/50"
              />
              <span className="hidden sm:inline text-sm text-white">Mihailo</span>
            </div>
          </div>
        </div>
      </div>

      {/* BODY: card overlapping the hero */}
      <div className="-mt-6 pb-10">
        <div className="mx-auto max-w-3xl px-4">
          <div className="overflow-hidden rounded-2xl bg-white shadow">
            <div className="border-b border-gray-200 px-5 py-3">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
              >
                <span aria-hidden>←</span> Back
              </button>
            </div>
            <div className="px-5 py-5">
              <div className="grid gap-4">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
