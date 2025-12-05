/**
 * GoalPost - SVG goal post at the end of the timeline
 */
export const GoalPost = () => (
  <div className="relative w-8 h-16 shrink-0">
    <div className="absolute inset-0 border-4 border-slate-300 border-l-0 rounded-r-sm bg-slate-400/20" />
    <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 32 64">
      <defs>
        <pattern id="net" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0 L8 8 M8 0 L0 8" stroke="white" strokeWidth="0.5" fill="none" />
        </pattern>
      </defs>
      <rect width="32" height="64" fill="url(#net)" />
    </svg>
  </div>
);

