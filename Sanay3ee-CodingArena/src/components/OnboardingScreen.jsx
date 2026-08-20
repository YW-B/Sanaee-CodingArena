/**
 * src/components/OnboardingScreen.jsx  ← Turn 1 Active Screen
 *
 * Welcome / role-selection screen for Sana'ee.
 * Faithfully adapts the Stitch HTML mockup into idiomatic React:
 *   • Floating animated trade-icon bubbles orbit the central logo
 *   • Staggered fade-in-up entrance typography
 *   • Two CTA buttons navigate into the router state machine
 *   • Ambient background glow layers sit behind content via negative z-index
 */

// Bubble definitions — each entry controls CSS custom properties & sizing
const BUBBLES = [
  { cls: 'b-1', icon: '🔧', style: { '--tx': '-80px',  '--ty': '-120px', width: 80,  height: 80,  animationDelay: '0s',   fontSize: '2.5rem', background: 'linear-gradient(135deg, rgba(252,211,77,0.2), transparent)' } },
  { cls: 'b-2', icon: '🔨', style: { '--tx': '100px',  '--ty': '-150px', width: 60,  height: 60,  animationDelay: '1s',   fontSize: '1.8rem', background: 'linear-gradient(135deg, rgba(233,114,255,0.2), transparent)' } },
  { cls: 'b-3', icon: '🏠', style: { '--tx': '-120px', '--ty': '40px',   width: 90,  height: 90,  animationDelay: '2s',   fontSize: '3rem',   background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)' } },
  { cls: 'b-4', icon: '💧', style: { '--tx': '130px',  '--ty': '60px',   width: 70,  height: 70,  animationDelay: '0.5s', fontSize: '2rem',   background: 'linear-gradient(135deg, rgba(252,211,77,0.15), transparent)' } },
  { cls: 'b-5', icon: '💡', style: { '--tx': '20px',   '--ty': '-180px', width: 100, height: 100, animationDelay: '2.5s', fontSize: '3.5rem', background: 'linear-gradient(135deg, rgba(233,114,255,0.15), transparent)' } },
  { cls: 'b-6', icon: '🪛', style: { '--tx': '-60px',  '--ty': '100px',  width: 65,  height: 65,  animationDelay: '1.5s', fontSize: '1.8rem', background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)' } },
];

/**
 * @param {{ onNavigate: (screen: string) => void }} props
 */
export default function OnboardingScreen({ onNavigate }) {
  return (
    <div className="relative min-h-screen bg-background text-on-background flex flex-col items-center justify-between px-4 md:px-16 overflow-hidden">

      {/* ── Top Balance Spacer ─────────────────────────────────────────── */}
      <div className="h-8 md:h-16 w-full flex-shrink-0" />

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto text-center z-10 relative">

        {/* ── Bubble Animation Container ──────────────────────────────── */}
        <div
          className="fade-in-up relative w-full flex justify-center items-center overflow-hidden mb-8"
          style={{ height: '40vh' }}
        >
          {/* Floating trade-icon bubbles */}
          {BUBBLES.map(({ cls, icon, style }) => (
            <span
              key={cls}
              className="bubble"
              style={style}
              aria-hidden="true"
            >
              {icon}
            </span>
          ))}

          {/* Central Brand Logo Anchor */}
          <div
            className="relative z-10 flex items-center justify-center rounded-full"
            style={{
              width: 120,
              height: 120,
              background: '#131313',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 0 40px rgba(0,0,0,0.5), inset 0 0 20px rgba(252,211,77,0.1)',
            }}
            aria-label="Sana'ee Logo"
          >
            <span
              className="text-primary-container font-display-lg"
              style={{ fontSize: '2.25rem', fontWeight: 700 }}
            >
              S&apos;
            </span>
          </div>
        </div>

        {/* ── Typography ─────────────────────────────────────────────── */}
        <div className="space-y-4 mb-12">
          <h1 className="font-display-lg text-display-lg text-on-background fade-in-up delay-1">
            Meet Sana&apos;ee.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[280px] mx-auto fade-in-up delay-2 leading-relaxed">
            The elite marketplace for home maintenance.
          </p>
        </div>
      </main>

      {/* ── Action Buttons ─────────────────────────────────────────────── */}
      <div className="w-full max-w-md mx-auto space-y-4 fade-in-up delay-3 z-20 pb-8">

        {/* Primary CTA — Customer */}
        <button
          onClick={() => onNavigate('customer-home')}
          className="
            w-full h-14
            bg-on-background text-background
            font-label-sm text-label-sm
            rounded-full
            flex items-center justify-center
            uppercase tracking-wider
            transition-all duration-300
            hover:bg-surface-variant hover:text-on-background
            active:scale-[0.98]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amberGold/60
          "
        >
          Log in as a Customer
        </button>

        {/* Secondary CTA — Tradesman */}
        <button
          onClick={() => onNavigate('craftsman-dashboard')}
          className="
            w-full h-14
            bg-surface-container/60 backdrop-blur-xl
            text-on-background
            font-label-sm text-label-sm
            rounded-full
            border border-white/10
            flex items-center justify-center
            uppercase tracking-wider
            transition-all duration-300
            hover:border-primary-container/50 hover:text-primary-container
            active:scale-[0.98]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container/60
          "
        >
          Log in as a Tradesman / Sanay3ee
        </button>

      </div>

      {/* ── Ambient Background Glows ───────────────────────────────────── */}
      {/* Centre radial — amber */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ambient-pulse -z-10"
        style={{
          width: '80vw',
          height: '80vw',
          maxWidth: '512px',
          maxHeight: '512px',
          background: 'rgba(252,211,77,0.05)',
          filter: 'blur(120px)',
        }}
        aria-hidden="true"
      />
      {/* Bottom-left — purple */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 rounded-full ambient-pulse -z-10"
        style={{
          width: '50vw',
          height: '50vw',
          background: 'rgba(247,173,255,0.05)',
          filter: 'blur(100px)',
          animationDelay: '3s',
        }}
        aria-hidden="true"
      />

    </div>
  );
}
