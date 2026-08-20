/**
 * src/App.jsx — Root Router & Shared State Engine
 *
 * Implements a lean state-based router for Sana'ee's screen navigation.
 * All shared state (current screen, prefilled AI problem input) lives here
 * and is passed down as props — no external router library required.
 *
 * Screen registry:
 *   'onboarding'           → OnboardingScreen   (Turn 1 — Active)
 *   'customer-home'        → CustomerHomeScreen  (Turn 2)
 *   'customer-dashboard'   → DispatchScreen      (Turn 3)
 *   'craftsman-dashboard'  → CraftsmanBoard      (Turn 4)
 */
import { useState } from 'react';

import OnboardingScreen    from './components/OnboardingScreen';
import CustomerHomeScreen  from './components/CustomerHomeScreen';
import DispatchScreen      from './components/DispatchScreen';
import CraftsmanBoard      from './components/CraftsmanBoard';

export default function App() {
  // ── Router State ─────────────────────────────────────────────────────────
  const [currentScreen, setCurrentScreen] = useState('onboarding');

  // ── Shared Cross-Screen Data ──────────────────────────────────────────────
  // Pre-populated problem description carried from CustomerHome → DispatchScreen
  const [prefilledProblem, setPrefilledProblem] = useState('');

  /**
   * Navigate to a named screen, optionally carrying a problem string
   * into the dispatch flow.
   *
   * @param {string} screen
   * @param {string} [problem]
   */
  function navigate(screen, problem = '') {
    if (problem) setPrefilledProblem(problem);
    setCurrentScreen(screen);
    // Scroll to top on each screen transition
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ── Screen Render Switch ─────────────────────────────────────────────────
  const sharedProps = { onNavigate: navigate };

  switch (currentScreen) {
    case 'customer-home':
      return (
        <CustomerHomeScreen
          {...sharedProps}
          prefilledProblem={prefilledProblem}
          onDispatch={(problem) => navigate('customer-dashboard', problem)}
        />
      );

    case 'customer-dashboard':
      return (
        <DispatchScreen
          {...sharedProps}
          prefilledProblem={prefilledProblem}
        />
      );

    case 'craftsman-dashboard':
      return <CraftsmanBoard {...sharedProps} />;

    case 'onboarding':
    default:
      return <OnboardingScreen {...sharedProps} />;
  }
}
