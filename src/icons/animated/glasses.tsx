import { type SVGProps, useId } from 'react'

export interface GlassesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reading glasses in the sun: a pair of eyes opens behind them and reads two lines, left to right, looks up at the
// bright sky, and the lenses turn dark, with a gleam running across; then they clear again.
const css = `
.la-glasses .la-glasses__fx-eyes { opacity: 0; transform-box: view-box; transform-origin: 12px 15px; }
.la-glasses .la-glasses__fx-tint { opacity: 0; }
.la-glasses:hover .la-glasses__fx-eyes, .la-glasses.la-on .la-glasses__fx-eyes { animation: la-glasses-eyes 1.2s both; }
.la-glasses:hover .la-glasses__fx-tint, .la-glasses.la-on .la-glasses__fx-tint { animation: la-glasses-tint 1.2s both; }
.la-glasses:hover .la-glasses__shine, .la-glasses.la-on .la-glasses__shine { animation: la-glasses-shine 1.2s both; }
@keyframes la-glasses-eyes {
  0% { opacity: 0; transform: translate(0, 0) scale(1, .1); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(0, 0) scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { opacity: 1; transform: translate(0px, 0) scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: translate(-1.4px, 0) scale(1, 1); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translate(-1.4px, 0) scale(1, 1); animation-timing-function: linear; }
  29.17% { opacity: 1; transform: translate(1.4px, 0) scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.5% { opacity: 1; transform: translate(-1.4px, 0) scale(1, 1); animation-timing-function: linear; }
  35% { opacity: 1; transform: translate(-1.4px, 0) scale(1, 1); animation-timing-function: linear; }
  45.83% { opacity: 1; transform: translate(1.4px, 0) scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; transform: translate(0, -1.4px) scale(1, 1); animation-timing-function: linear; }
  65.83% { opacity: 1; transform: translate(0, -1.4px) scale(1, 1); animation-timing-function: steps(1, end); }
  65.92% { opacity: 0; transform: translate(0, 0) scale(1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 0) scale(1, .1); }
}
@keyframes la-glasses-tint {
  0% { opacity: 0; transform: translateY(-8.5px); animation-timing-function: steps(1, end); }
  55.83% { opacity: 1; transform: translateY(-8.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: translateY(-8.5px); animation-timing-function: steps(1, end); }
  95.92% { opacity: 0; transform: translateY(-8.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-8.5px); }
}
@keyframes la-glasses-shine {
  0% { transform: none; animation-timing-function: linear; }
  65.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.83% { transform: translateX(14px); animation-timing-function: linear; }
  96.67% { transform: translateX(14px); animation-timing-function: steps(1, end); }
  96.75% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-glasses .la-glasses__fx-eyes, .la-glasses .la-glasses__fx-tint, .la-glasses .la-glasses__shine { animation: none !important; } }
`

export function GlassesIcon({ size = 24, animate, className, ...props }: GlassesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lensesId = `la-glasses-lenses-${uid}`
  const gleamId = `la-glasses-gleam-${uid}`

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
      className={`la-glasses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={lensesId}>
          <circle cx="6" cy="15" r="4" />
          <circle cx="18" cy="15" r="4" />
        </clipPath>
        <mask id={gleamId} maskUnits="userSpaceOnUse" x="-12" y="-14" width="48" height="50">
          <rect x="-12" y="-14" width="48" height="50" fill="white" stroke="none" />
          <path className="la-glasses__shine" stroke="black" strokeWidth={1.5} strokeLinecap="butt" d="M-3 20 1 10M9 20l4-10" />
        </mask>
      </defs>
      <g clipPath={`url(#${lensesId})`}>
        <path className="la-glasses__fx-eyes" fill="currentColor" stroke="none" d="M4.4 15a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0zM16.4 15a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0z" />
        <g mask={`url(#${gleamId})`}>
          <path className="la-glasses__fx-tint" fill="currentColor" stroke="none" d="M1 10h22v10H1z" />
        </g>
      </g>
      <circle cx="6" cy="15" r="4" />
      <circle cx="18" cy="15" r="4" />
      <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" />
      <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />
    </svg>
  )
}

export default GlassesIcon
