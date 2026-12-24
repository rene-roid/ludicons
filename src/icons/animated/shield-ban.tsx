import { type SVGProps, useId } from 'react'

export interface ShieldBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Barred: the bar is drawn back like a bolt and slams home, two armour plates close in on it from both sides until
// the ban is a white slit in a solid shield, and after a beat they slide apart again.
const css = `
.la-shield-ban .la-shield-ban__fx-ink { opacity: 0; }
.la-shield-ban:hover .la-shield-ban__bar, .la-shield-ban.la-on .la-shield-ban__bar { animation: la-shield-ban-bar 1s both; }
.la-shield-ban:hover .la-shield-ban__fx-ink, .la-shield-ban.la-on .la-shield-ban__fx-ink { animation: la-shield-ban-fx-ink 1s both; }
.la-shield-ban:hover .la-shield-ban__strip, .la-shield-ban.la-on .la-shield-ban__strip { animation: la-shield-ban-strip 1s both; }
@keyframes la-shield-ban-bar {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  28%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-ban-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; }
}
@keyframes la-shield-ban-strip {
  0%, 27% { stroke-width: 23; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  42% { stroke-width: 0; animation-timing-function: steps(1, end); }
  62% { stroke-width: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { stroke-width: 23; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-ban .la-shield-ban__bar, .la-shield-ban .la-shield-ban__fx-ink, .la-shield-ban .la-shield-ban__strip { animation: none !important; } }
`

export function ShieldBanIcon({ size = 24, animate, className, ...props }: ShieldBanIconProps) {
  const id = `la-shield-ban-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shield-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-shield-ban__bar" pathLength={1} d="m4.243 5.21 14.39 12.472" />
            <path className="la-shield-ban__strip" strokeWidth="23" d="m4.243 5.21 14.39 12.472" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-shield-ban__strip" stroke="#fff" strokeWidth="23" d="m4.243 5.21 14.39 12.472" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-shield-ban__bar" pathLength={1} d="m4.243 5.21 14.39 12.472" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-shield-ban__fx-ink" fill="currentColor" stroke="none" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
    </svg>
  )
}

export default ShieldBanIcon
