import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeefOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No meat: the slash pulls back and the steak is whole again; it starts to sear dark from below, but before it is
// done the slash slices down through it: the dark meat is held cut in two under the blow, then the heat drains out
// of it.
const css = `
.la-beef-off .la-beef-off__fx-whole, .la-beef-off .la-beef-off__fx-gap, .la-beef-off .la-beef-off__fx-sear { opacity: 0; }
.la-beef-off:hover .la-beef-off__slash, .la-beef-off.la-on .la-beef-off__slash { animation: la-beef-off-slash 1200ms both; }
.la-beef-off:hover .la-beef-off__sign, .la-beef-off.la-on .la-beef-off__sign { animation: la-beef-off-sign 1200ms both; }
.la-beef-off:hover .la-beef-off__cut, .la-beef-off.la-on .la-beef-off__cut { animation: la-beef-off-cut 1200ms both; }
.la-beef-off:hover .la-beef-off__fx-whole, .la-beef-off.la-on .la-beef-off__fx-whole { animation: la-beef-off-fx-whole 1200ms both; }
.la-beef-off:hover .la-beef-off__fx-gap, .la-beef-off.la-on .la-beef-off__fx-gap { animation: la-beef-off-fx-gap 1200ms both; }
.la-beef-off:hover .la-beef-off__fx-sear, .la-beef-off.la-on .la-beef-off__fx-sear { animation: la-beef-off-fx-sear 1200ms both; }
@keyframes la-beef-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  48.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-beef-off-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  54.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33% { transform: translate(0.8px, 0.8px); animation-timing-function: steps(1, end); }
  66.67% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-beef-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.83% { opacity: 0; animation-timing-function: steps(1, end); }
  53.75% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-beef-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; animation-timing-function: steps(1, end); }
  53.75% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-beef-off-fx-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.75% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-beef-off-fx-sear {
  0% { opacity: 1; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: translate(0, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: translate(0, 2.5px); animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; transform: translate(0, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.17% { opacity: 1; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  89.25% { opacity: 0; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 17px); }
}
@media (prefers-reduced-motion: reduce) { .la-beef-off .la-beef-off__slash, .la-beef-off .la-beef-off__sign, .la-beef-off .la-beef-off__cut, .la-beef-off .la-beef-off__fx-whole, .la-beef-off .la-beef-off__fx-gap, .la-beef-off .la-beef-off__fx-sear { animation: none !important; } }
`

export function BeefOffIcon({ size = 24, animate, className, ...props }: BeefOffIconProps) {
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
      className={`la-beef-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-beef-off-face-${id}`}><path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3z" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beef-off-bone-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><circle cx="12.5" cy="8.5" r="1.5" fill="#000" stroke="none" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beef-off-gap-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-beef-off__fx-gap" stroke="#000" strokeWidth={5} d="m1 1 22 22" /></mask>
      </defs>
      <g className="la-beef-off__sign">
        <g className="la-beef-off__cut">
          <path d="M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12" />
          <path d="M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04" />
          <path d="M18.013 18.013C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
          <path d="m18.5 6 2.19 4.5a6.48 6.48 0 0 1-.139 4.393" />
          <path d="M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151" />
        </g>
        {/* the steak in one piece, and the dark sear rising through it */}
        <g className="la-beef-off__fx-whole">
          <path className="la-beef-off__fx-whole-face" d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3z" />
          <path className="la-beef-off__fx-whole-side" d="m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
          <circle className="la-beef-off__fx-whole-bone" cx="12.5" cy="8.5" r="2.5" />
        </g>
        <g mask={`url(#la-beef-off-gap-${id})`}><g clipPath={`url(#la-beef-off-face-${id})`}><g mask={`url(#la-beef-off-bone-${id})`}><rect className="la-beef-off__fx-sear" fill="currentColor" stroke="none" x="0" y="1" width="20" height="18" /></g></g></g>
        <path className="la-beef-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BeefOffIcon
