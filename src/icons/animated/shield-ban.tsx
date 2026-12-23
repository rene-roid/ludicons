import { useId, type SVGProps } from 'react'

export interface ShieldBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Barred: the bar is drawn like a bolt, then slams home and two armour plates close in on it from both sides, leaving
// the ban as a slit in a solid shield, before they slide open again.
const css = `
.la-shield-ban .la-shield-ban__fx-solid { opacity: 0; }
.la-shield-ban:hover .la-shield-ban__bar, .la-shield-ban.la-on .la-shield-ban__bar { animation: la-shield-ban-bar 1.05s both; }
.la-shield-ban:hover .la-shield-ban__fx-solid, .la-shield-ban.la-on .la-shield-ban__fx-solid { animation: la-shield-ban-fx-solid 1.05s steps(1, end) both; }
.la-shield-ban:hover .la-shield-ban__slit, .la-shield-ban.la-on .la-shield-ban__slit { animation: la-shield-ban-slit 1.05s both; }
@keyframes la-shield-ban-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  19.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-ban-fx-solid {
  0% { opacity: 0; }
  38% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-shield-ban-slit {
  0%, 38% { stroke-width: 22; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  49.9% { stroke-width: 5; animation-timing-function: steps(1, end); }
  50% { stroke-width: 2.2; animation-timing-function: steps(1, end); }
  68% { stroke-width: 5; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  88%, 100% { stroke-width: 22; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-ban .la-shield-ban__bar, .la-shield-ban .la-shield-ban__fx-solid, .la-shield-ban .la-shield-ban__slit { animation: none !important; } }
`

export function ShieldBanIcon({ size = 24, animate, className, ...props }: ShieldBanIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <mask id={`la-shield-ban-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-shield-ban__slit" d="m0 1.53 24 20.802" stroke="#000" strokeLinecap="butt" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#la-shield-ban-ink-${id})`}>
        <path className="la-shield-ban__fx-solid" fill="currentColor" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path className="la-shield-ban__bar" d="m4.243 5.21 14.39 12.472" pathLength={1} />
    </svg>
  )
}

export default ShieldBanIcon
