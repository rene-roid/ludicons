import { useId, type SVGProps } from 'react'

export interface BadgeQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// "Hmm? Aha!": the hook of the question mark is pulled straight into an exclamation mark, rays burst off the corners,
// and then the hook curls over again.
const css = `
.la-badge-question-mark .la-badge-question-mark__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-question-mark .la-badge-question-mark__fx-ink { opacity: 0; }
.la-badge-question-mark .la-badge-question-mark__fx-tick { opacity: 0; }
.la-badge-question-mark .la-badge-question-mark__fx-hook, .la-badge-question-mark .la-badge-question-mark__fx-stem { opacity: 0; }
.la-badge-question-mark:hover .la-badge-question-mark__hole, .la-badge-question-mark.la-on .la-badge-question-mark__hole { animation: la-badge-question-mark-hole 1.3s both; }
.la-badge-question-mark:hover .la-badge-question-mark__fx-ink, .la-badge-question-mark.la-on .la-badge-question-mark__fx-ink { animation: la-badge-question-mark-ink 1.3s both; }
.la-badge-question-mark:hover .la-badge-question-mark__fx-hook, .la-badge-question-mark.la-on .la-badge-question-mark__fx-hook { animation: la-badge-question-mark-hook 1.3s both; }
.la-badge-question-mark:hover .la-badge-question-mark__fx-stem, .la-badge-question-mark.la-on .la-badge-question-mark__fx-stem { animation: la-badge-question-mark-stem 1.3s both; }
.la-badge-question-mark:hover .la-badge-question-mark__fx-tick, .la-badge-question-mark.la-on .la-badge-question-mark__fx-tick { animation: la-badge-question-mark-tick 1.3s both; }
@keyframes la-badge-question-mark-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-question-mark-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  36.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-question-mark-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  72.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@keyframes la-badge-question-mark-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  60.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-question-mark .la-badge-question-mark__hole, .la-badge-question-mark .la-badge-question-mark__fx-ink, .la-badge-question-mark .la-badge-question-mark__fx-hook, .la-badge-question-mark .la-badge-question-mark__fx-stem, .la-badge-question-mark .la-badge-question-mark__fx-tick { animation: none !important; } }
`

export function BadgeQuestionMarkIcon({ size = 24, animate, className, ...props }: BadgeQuestionMarkIconProps) {
  const id = `la-badge-question-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-badge-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-question-mark__fx-hook" pathLength={1} d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
            <path className="la-badge-question-mark__fx-stem" pathLength={1} d="M12 13V6.8" />
            <path d="M12 17h.01" />
            <path className="la-badge-question-mark__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-question-mark__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path d="M12 17h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-question-mark__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <path className="la-badge-question-mark__fx-tick" pathLength={1} d="M20.7 3.3l1.7-1.7" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} d="M3.3 3.3 1.6 1.6" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} d="M20.7 20.7l1.7 1.7" />
      <path className="la-badge-question-mark__fx-tick" pathLength={1} d="M3.3 20.7l-1.7 1.7" />
    </svg>
  )
}

export default BadgeQuestionMarkIcon
