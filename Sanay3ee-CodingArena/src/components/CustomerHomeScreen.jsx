/**
 * src/components/CustomerHomeScreen.jsx  ← Turn 2 Placeholder
 *
 * Customer home — problem intake, AI dispatch, and booking flow.
 * Full implementation scheduled for Turn 2.
 */

/**
 * @param {{ onNavigate: (screen: string) => void, prefilledProblem: string }} props
 */
export default function CustomerHomeScreen({ onNavigate, prefilledProblem }) {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center gap-6 px-4">

      {/* Screen label chip */}
      <span className="px-3 py-1 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-amberGold uppercase tracking-wider">
        Turn 2 · Customer Home
      </span>

      <h2 className="font-display-lg text-headline-lg text-on-background text-center">
        What needs fixing?
      </h2>

      <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-xs">
        AI-powered dispatch, real-time tracking, and vetted craftsmen — coming in the next build.
      </p>

      {prefilledProblem && (
        <p className="font-data-mono text-data-mono text-primary-container bg-surface-container px-4 py-2 rounded-lg">
          Prefilled: &ldquo;{prefilledProblem}&rdquo;
        </p>
      )}

      <button
        onClick={() => onNavigate('onboarding')}
        className="mt-4 px-8 h-12 rounded-full bg-surface-container border border-white/10 font-label-sm text-label-sm text-on-background uppercase tracking-wider hover:border-primary-container/50 hover:text-primary-container transition-all duration-300"
      >
        ← Back to Onboarding
      </button>
    </div>
  );
}
