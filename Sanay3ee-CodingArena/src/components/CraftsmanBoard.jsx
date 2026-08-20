/**
 * src/components/CraftsmanBoard.jsx  ← Turn 4 Placeholder
 *
 * Craftsman-side earnings board — incoming job requests, accept/decline
 * controls, earnings dashboard, and availability toggle. Full Turn 4.
 */

/**
 * @param {{ onNavigate: (screen: string) => void }} props
 */
export default function CraftsmanBoard({ onNavigate }) {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center gap-6 px-4">

      <span className="px-3 py-1 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-royalPurple uppercase tracking-wider">
        Turn 4 · Craftsman Board
      </span>

      <h2 className="font-display-lg text-headline-lg text-on-background text-center">
        صنيعي Dashboard
      </h2>

      <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-xs">
        Incoming jobs, earnings analytics, and availability controls — coming in Turn 4.
      </p>

      <button
        onClick={() => onNavigate('onboarding')}
        className="mt-4 px-8 h-12 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-on-background uppercase tracking-wider hover:border-royalPurple/50 hover:text-royalPurple transition-all duration-300"
      >
        ← Back to Onboarding
      </button>
    </div>
  );
}
