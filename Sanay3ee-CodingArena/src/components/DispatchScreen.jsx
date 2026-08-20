/**
 * src/components/DispatchScreen.jsx  ← Turn 3 Placeholder
 *
 * Customer dispatch dashboard — live job tracking, craftsman ETA,
 * and real-time status updates. Full implementation in Turn 3.
 */

/**
 * @param {{ onNavigate: (screen: string) => void }} props
 */
export default function DispatchScreen({ onNavigate }) {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center gap-6 px-4">

      <span className="px-3 py-1 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-nileTeal uppercase tracking-wider">
        Turn 3 · Customer Dashboard
      </span>

      <h2 className="font-display-lg text-headline-lg text-on-background text-center">
        Your Job is Dispatched
      </h2>

      <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-xs">
        Live craftsman tracking, ETA countdown, and job status stream — coming soon.
      </p>

      <button
        onClick={() => onNavigate('customer-home')}
        className="mt-4 px-8 h-12 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-on-background uppercase tracking-wider hover:border-nileTeal/50 hover:text-nileTeal transition-all duration-300"
      >
        ← Back to Home
      </button>
    </div>
  );
}
