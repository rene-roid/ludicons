import { useId, type SVGProps } from 'react'

export interface BadgePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Discount: ink closes in from the rim until the badge is one solid seal, the slash of the percent sign is struck
// across it in white, its two dots slide out from the slash to either side, and the seal opens up again from the middle.
const css = `
.la-badge-percent .la-badge-percent__hole { transform-box: view-box; transform-origin: 12px 12px;; }
.la-badge-percent .la-badge-percent__fx-ink { opacity: 0; }
.la-badge-percent .la-badge-percent__fx-dot-a, .la-badge-percent .la-badge-percent__fx-dot-b, .la-badge-percent .la-badge-percent__fx-slash { opacity: 0; }
.la-badge-percent:hover .la-badge-percent__hole, .la-badge-percent.la-on .la-badge-percent__hole { animation: la-badge-percent-hole 1.05s both; }
.la-badge-percent:hover .la-badge-percent__fx-ink, .la-badge-percent.la-on .la-badge-percent__fx-ink { animation: la-badge-percent-ink 1.05s both; }
.la-badge-percent:hover .la-badge-percent__fx-slash, .la-badge-percent.la-on .la-badge-percent__fx-slash { animation: la-badge-percent-slash 1.05s both; }
.la-badge-percent:hover .la-badge-percent__fx-dot-a, .la-badge-percent.la-on .la-badge-percent__fx-dot-a { animation: la-badge-percent-dot-a 1.05s both; }
.la-badge-percent:hover .la-badge-percent__fx-dot-b, .la-badge-percent.la-on .la-badge-percent__fx-dot-b { animation: la-badge-percent-dot-b 1.05s both; }
@keyframes la-badge-percent-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-badge-percent-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-badge-percent-slash {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-percent-dot-a {
  0% { opacity: 0; transform: translate(3px, 3px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(3px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { opacity: 1; transform: none; }
}
@keyframes la-badge-percent-dot-b {
  0% { opacity: 0; transform: translate(-3px, -3px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(-3px, -3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-percent .la-badge-percent__hole, .la-badge-percent .la-badge-percent__fx-ink, .la-badge-percent .la-badge-percent__fx-slash, .la-badge-percent .la-badge-percent__fx-dot-a, .la-badge-percent .la-badge-percent__fx-dot-b { animation: none !important; } }
`

export function BadgePercentIcon({ size = 24, animate, className, ...props }: BadgePercentIconProps) {
  const id = `la-badge-percent-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-percent__fx-slash" pathLength={1} d="m9 15 6-6" />
            <path className="la-badge-percent__fx-dot-a" d="M9 9h.01" />
            <path className="la-badge-percent__fx-dot-b" d="M15 15h.01" />
            <path className="la-badge-percent__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-percent__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m15 9-6 6" />
        <path d="M9 9h.01" />
        <path d="M15 15h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-percent__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgePercentIcon
