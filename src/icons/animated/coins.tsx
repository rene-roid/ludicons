import { type SVGProps, useId } from 'react'

export interface CoinsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Solid gold: the two coins roll against each other once round, one each way, like a pair of wheels, and ink closes
// in from their rims until both are solid with a white 1 on them; as they come to rest they open up again from the
// middle.
const css = `
.la-coins .la-coins__one-1, .la-coins .la-coins__hole-1 { transform-box: view-box; transform-origin: 16px 8px; }
.la-coins .la-coins__one-2, .la-coins .la-coins__hole-2 { transform-box: view-box; transform-origin: 8px 16px; }
.la-coins .la-coins__fx-gold-1, .la-coins .la-coins__fx-gold-2 { opacity: 0; }
.la-coins:hover .la-coins__one-1, .la-coins.la-on .la-coins__one-1 { animation: la-coins-one-1 1.08s both; }
.la-coins:hover .la-coins__one-2, .la-coins.la-on .la-coins__one-2 { animation: la-coins-one-2 1.08s both; }
.la-coins:hover .la-coins__hole-1, .la-coins.la-on .la-coins__hole-1 { animation: la-coins-hole-1 1.08s both; }
.la-coins:hover .la-coins__hole-2, .la-coins.la-on .la-coins__hole-2 { animation: la-coins-hole-2 1.08s both; }
.la-coins:hover .la-coins__fx-gold-1, .la-coins.la-on .la-coins__fx-gold-1, .la-coins:hover .la-coins__fx-gold-2, .la-coins.la-on .la-coins__fx-gold-2 { animation: la-coins-gold-1 1.08s both; }
@keyframes la-coins-one-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  72.22% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  72.41%, 100% { transform: none; }
}
@keyframes la-coins-one-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  72.22% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  72.41%, 100% { transform: none; }
}
@keyframes la-coins-hole-1 {
  0%, 1.85% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  20.37%, 55.56% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  83.33%, 100% { transform: none; }
}
@keyframes la-coins-hole-2 {
  0%, 8.33% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  26.85%, 62.04% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  89.81%, 100% { transform: none; }
}
@keyframes la-coins-gold-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  90.28%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-coins .la-coins__one-1, .la-coins .la-coins__one-2, .la-coins .la-coins__hole-1, .la-coins .la-coins__hole-2, .la-coins .la-coins__fx-gold-1, .la-coins .la-coins__fx-gold-2 { animation: none !important; } }
`

export function CoinsIcon({ size = 24, animate, className, ...props }: CoinsIconProps) {
  const id = `la-coins-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-coins${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-coins__hole-1" cx="16" cy="8" r="6" fill="#000" stroke="#000" />
          <path className="la-coins__one-1" stroke="#000" strokeWidth={1.8} d="M15 6h1v4" />
        </mask>
        <mask id={`${id}-ink-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="16" cy="8" r="9" fill="#000" stroke="none" />
          <circle className="la-coins__hole-2" cx="8" cy="16" r="6" fill="#000" stroke="#000" />
          <path className="la-coins__one-2" stroke="#000" strokeWidth={1.8} d="m6.134 14.768.866-.5 2 3.464" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-coins__hole-1" cx="16" cy="8" r="6" fill="#fff" stroke="none" />
          <circle className="la-coins__hole-2" cx="8" cy="16" r="6" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
      <circle cx="16" cy="8" r="6" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-coins__one-1" d="M15 6h1v4" />
        <path className="la-coins__one-2" d="m6.134 14.768.866-.5 2 3.464" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-coins__fx-gold-1" cx="16" cy="8" r="6" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-ink-back)`}>
        <circle className="la-coins__fx-gold-2" cx="8" cy="16" r="6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CoinsIcon
