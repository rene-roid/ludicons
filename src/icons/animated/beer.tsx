import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pint: dark beer fills the mug from the bottom, bubbles racing up through it, and lifts the head of foam, which
// swells over the rim; then it is drunk down in two long gulps.
const css = `
.la-beer .la-beer__fx-beer, .la-beer .la-beer__fx-bub-b, .la-beer .la-beer__fx-bub-c { opacity: 0; }
.la-beer .la-beer__foam { transform-box: view-box; transform-origin: 11px 8px; }
.la-beer .la-beer__fx-bub-b { transform-box: fill-box; transform-origin: center; }
.la-beer .la-beer__fx-bub-c { transform-box: fill-box; transform-origin: center; }
.la-beer:hover .la-beer__fx-beer, .la-beer.la-on .la-beer__fx-beer { animation: la-beer-fx-beer 1300ms both; }
.la-beer:hover .la-beer__foam, .la-beer.la-on .la-beer__foam { animation: la-beer-foam 1300ms both; }
.la-beer:hover .la-beer__fx-bub-b, .la-beer.la-on .la-beer__fx-bub-b { animation: la-beer-fx-bub-b 1300ms both; }
.la-beer:hover .la-beer__fx-bub-c, .la-beer.la-on .la-beer__fx-bub-c { animation: la-beer-fx-bub-c 1300ms both; }
@keyframes la-beer-fx-beer {
  0% { opacity: 1; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(0, 15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  55.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.69% { opacity: 1; transform: translate(0, 7.5px); animation-timing-function: steps(1, end); }
  72.31% { opacity: 1; transform: translate(0, 7.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.38% { opacity: 1; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  85.46% { opacity: 0; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 15px); }
}
@keyframes la-beer-foam {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32.31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.38% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-beer-fx-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.54% { opacity: 1; transform: translate(0, -10.5px); animation-timing-function: steps(1, end); }
  41.62% { opacity: 0; transform: translate(0, -10.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -10.5px); }
}
@keyframes la-beer-fx-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; transform: none; animation-timing-function: linear; }
  53.08% { opacity: 1; transform: translate(0, -10.5px); animation-timing-function: steps(1, end); }
  53.15% { opacity: 0; transform: translate(0, -10.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -10.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-beer .la-beer__fx-beer, .la-beer .la-beer__foam, .la-beer .la-beer__fx-bub-b, .la-beer .la-beer__fx-bub-c { animation: none !important; } }
`

export function BeerIcon({ size = 24, animate, className, ...props }: BeerIconProps) {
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
      className={`la-beer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-beer-glass-${id}`}><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8z" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beer-fizz-${id}`}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path stroke="#000" d="M9 12v6M13 12v6" />
          <circle className="la-beer__fx-bub-b" cx="6.8" cy="20.2" r=".9" fill="#000" stroke="none" />
          <circle className="la-beer__fx-bub-c" cx="15.2" cy="20" r=".9" fill="#000" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beer-dry-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><g clipPath={`url(#la-beer-glass-${id})`}><path className="la-beer__fx-beer" fill="#000" stroke="none" d="M4 8h14v15H4z" /></g></mask>
      </defs>
      <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
      <g mask={`url(#la-beer-dry-${id})`}>
        <path d="M9 12v6" />
        <path d="M13 12v6" />
      </g>
      {/* the beer; the two lines on the glass show white through it */}
      <g clipPath={`url(#la-beer-glass-${id})`}><g mask={`url(#la-beer-fizz-${id})`}><path className="la-beer__fx-beer" fill="currentColor" stroke="none" d="M4 8h14v15H4z" /></g></g>
      <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
      <g className="la-beer__foam"><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5" /></g>
    </svg>
  )
}

export default BeerIcon
