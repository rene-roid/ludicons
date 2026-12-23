import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No alcohol: the slash pulls back and the mug is whole again; dark beer starts to fill it from the bottom, but
// before it is full the slash slices down through it: the beer is held cut in two under the blow, then it drains
// away.
const css = `
.la-beer-off .la-beer-off__fx-whole, .la-beer-off .la-beer-off__fx-gap, .la-beer-off .la-beer-off__fx-beer { opacity: 0; }
.la-beer-off:hover .la-beer-off__slash, .la-beer-off.la-on .la-beer-off__slash { animation: la-beer-off-slash 1200ms both; }
.la-beer-off:hover .la-beer-off__sign, .la-beer-off.la-on .la-beer-off__sign { animation: la-beer-off-sign 1200ms both; }
.la-beer-off:hover .la-beer-off__cut, .la-beer-off.la-on .la-beer-off__cut { animation: la-beer-off-cut 1200ms both; }
.la-beer-off:hover .la-beer-off__fx-whole, .la-beer-off.la-on .la-beer-off__fx-whole { animation: la-beer-off-fx-whole 1200ms both; }
.la-beer-off:hover .la-beer-off__fx-gap, .la-beer-off.la-on .la-beer-off__fx-gap { animation: la-beer-off-fx-gap 1200ms both; }
.la-beer-off:hover .la-beer-off__fx-beer, .la-beer-off.la-on .la-beer-off__fx-beer { animation: la-beer-off-fx-beer 1200ms both; }
@keyframes la-beer-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  48.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-beer-off-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  54.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33% { transform: translate(0.8px, 0.8px); animation-timing-function: steps(1, end); }
  66.67% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-beer-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.83% { opacity: 0; animation-timing-function: steps(1, end); }
  53.75% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-beer-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; animation-timing-function: steps(1, end); }
  53.75% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-beer-off-fx-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.75% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-beer-off-fx-beer {
  0% { opacity: 1; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: translate(0, 15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: translate(0, 2.5px); animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; transform: translate(0, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.17% { opacity: 1; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  89.25% { opacity: 0; transform: translate(0, 15px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 15px); }
}
@media (prefers-reduced-motion: reduce) { .la-beer-off .la-beer-off__slash, .la-beer-off .la-beer-off__sign, .la-beer-off .la-beer-off__cut, .la-beer-off .la-beer-off__fx-whole, .la-beer-off .la-beer-off__fx-gap, .la-beer-off .la-beer-off__fx-beer { animation: none !important; } }
`

export function BeerOffIcon({ size = 24, animate, className, ...props }: BeerOffIconProps) {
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
      className={`la-beer-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-beer-off-glass-${id}`}><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8z" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beer-off-lines-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path stroke="#000" d="M9 12v6M13 12v6" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beer-off-dry-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><g clipPath={`url(#la-beer-off-glass-${id})`}><path className="la-beer-off__fx-beer" fill="#000" stroke="none" d="M4 8h14v15H4z" /></g></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beer-off-gap-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-beer-off__fx-gap" stroke="#000" strokeWidth={5} d="m1 1 22 22" /></mask>
      </defs>
      <g className="la-beer-off__sign">
        <g className="la-beer-off__cut">
          <g mask={`url(#la-beer-off-dry-${id})`}>
            <path d="M13 13v5" />
            <path d="M9 14.6V18" />
          </g>
          <path d="M17 11.47V8" />
          <path d="M17 11h1a3 3 0 0 1 2.745 4.211" />
          <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" />
          <path d="M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268" />
          <path d="M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.2 3.2 0 0 0-.842.12" />
        </g>
        {/* the mug in one piece, and the beer rising in it */}
        <g className="la-beer-off__fx-whole">
          <path className="la-beer-off__fx-whole-glass" d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8M17 11h1a3 3 0 0 1 0 6h-1" />
          <path className="la-beer-off__fx-whole-lines" mask={`url(#la-beer-off-dry-${id})`} d="M9 12v6M13 12v6" />
          <path className="la-beer-off__fx-whole-foam" d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5" />
        </g>
        <g mask={`url(#la-beer-off-gap-${id})`}><g clipPath={`url(#la-beer-off-glass-${id})`}><g mask={`url(#la-beer-off-lines-${id})`}><path className="la-beer-off__fx-beer" fill="currentColor" stroke="none" d="M4 8h14v15H4z" /></g></g></g>
        <path className="la-beer-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BeerOffIcon
