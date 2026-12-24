import { useId, type SVGProps } from 'react'

export interface BadgeJapaneseYenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed: ink closes in from the rim until the badge is one solid seal, the yen sign is
// drawn on it stroke by stroke in white and held, and the seal opens up again from the middle.
const css = `
.la-badge-japanese-yen .la-badge-japanese-yen__hole { transform-box: view-box; transform-origin: 12px 12px;; }
.la-badge-japanese-yen .la-badge-japanese-yen__fx-ink { opacity: 0; }
.la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-1, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-2, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-3, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-4 { opacity: 0; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__hole, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__hole { animation: la-badge-japanese-yen-hole 1.05s both; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__fx-ink, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__fx-ink { animation: la-badge-japanese-yen-ink 1.05s both; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__fx-cut-1, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__fx-cut-1 { animation: la-badge-japanese-yen-cut-1 1.05s both; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__fx-cut-2, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__fx-cut-2 { animation: la-badge-japanese-yen-cut-2 1.05s both; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__fx-cut-3, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__fx-cut-3 { animation: la-badge-japanese-yen-cut-3 1.05s both; }
.la-badge-japanese-yen:hover .la-badge-japanese-yen__fx-cut-4, .la-badge-japanese-yen.la-on .la-badge-japanese-yen__fx-cut-4 { animation: la-badge-japanese-yen-cut-4 1.05s both; }
@keyframes la-badge-japanese-yen-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-badge-japanese-yen-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-badge-japanese-yen-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.28%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-japanese-yen-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  30.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.72%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-japanese-yen-cut-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.4%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-japanese-yen-cut-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  46.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-japanese-yen .la-badge-japanese-yen__hole, .la-badge-japanese-yen .la-badge-japanese-yen__fx-ink, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-1, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-2, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-3, .la-badge-japanese-yen .la-badge-japanese-yen__fx-cut-4 { animation: none !important; } }
`

export function BadgeJapaneseYenIcon({ size = 24, animate, className, ...props }: BadgeJapaneseYenIconProps) {
  const id = `la-badge-japanese-yen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-japanese-yen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-japanese-yen__fx-cut-1" pathLength={1} d="m9 8 3 3v7" />
            <path className="la-badge-japanese-yen__fx-cut-2" pathLength={1} d="m12 11 3-3" />
            <path className="la-badge-japanese-yen__fx-cut-3" pathLength={1} d="M9 12h6" />
            <path className="la-badge-japanese-yen__fx-cut-4" pathLength={1} d="M9 16h6" />
            <path className="la-badge-japanese-yen__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-japanese-yen__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m9 8 3 3v7" />
        <path d="m12 11 3-3" />
        <path d="M9 12h6" />
        <path d="M9 16h6" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-japanese-yen__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeJapaneseYenIcon
