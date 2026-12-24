import { type SVGProps } from 'react'

export interface FocusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Focusing: the brackets spread and the ring opens wide, then both close in at once, the ring down to a sharp
// solid point in the middle of the brackets; locked for a beat, then everything eases back.
const css = `
.la-focus .la-focus__tl { --x: -1; --y: -1; }
.la-focus .la-focus__tr { --x: 1; --y: -1; }
.la-focus .la-focus__br { --x: 1; --y: 1; }
.la-focus .la-focus__bl { --x: -1; --y: 1; }
.la-focus:hover .la-focus__corner, .la-focus.la-on .la-focus__corner { animation: la-focus-corner 0.9s both; }
.la-focus:hover .la-focus__ring, .la-focus.la-on .la-focus__ring { animation: la-focus-ring 0.9s both; }
@keyframes la-focus-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.11%, 26.67% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.44%, 60% { transform: translate(calc(var(--x) * -3px), calc(var(--y) * -3px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.11%, 100% { transform: none; }
}
@keyframes la-focus-ring {
  0% { r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.11%, 26.67% { r: 5.2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.44%, 60% { r: 1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.11%, 100% { r: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-focus .la-focus__corner, .la-focus .la-focus__ring { animation: none !important; } }
`

export function FocusIcon({ size = 24, animate, className, ...props }: FocusIconProps) {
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
      className={`la-focus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-focus__ring" cx="12" cy="12" r="3" />
      <path className="la-focus__corner la-focus__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-focus__corner la-focus__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-focus__corner la-focus__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-focus__corner la-focus__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </svg>
  )
}

export default FocusIcon
