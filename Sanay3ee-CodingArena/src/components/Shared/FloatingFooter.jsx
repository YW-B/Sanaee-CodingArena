/**
 * src/components/Shared/FloatingFooter.jsx
 *
 * Glassmorphic footer pod — a reusable fixed-bottom action tray
 * shared across all screens in the Sana'ee app.
 *
 * Props:
 *   children  — action buttons / content to render inside the pod
 *   className — optional extra Tailwind classes to merge onto the wrapper
 */
export default function FloatingFooter({ children, className = '' }) {
  return (
    <footer
      className={[
        // Positioning
        'fixed bottom-0 left-0 right-0 z-50',
        // Glassmorphic surface
        'bg-surface-container/60 backdrop-blur-xl',
        'border-t border-white/[0.07]',
        // Layout
        'flex flex-col items-center gap-3',
        'px-4 pt-4 pb-8 md:pb-6',
        // Safe-area padding for iOS notch devices
        'safe-area-pb',
        className,
      ].join(' ')}
    >
      {/* Subtle drag handle indicator */}
      <div className="w-10 h-1 rounded-full bg-white/20 mb-1" aria-hidden="true" />
      {children}
    </footer>
  );
}
