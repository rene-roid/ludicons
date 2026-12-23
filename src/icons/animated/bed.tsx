import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast asleep: somebody turns up in the bed, a head on the pillow and a shape under the blanket that swells and
// sinks with each breath, and a big Z drifts up off them with every one; then they are up and gone.
const css = `
.la-bed { overflow: visible; }
.la-bed .la-bed__fx-who, .la-bed .la-bed__fx-breath, .la-bed .la-bed__fx-z-a, .la-bed .la-bed__fx-z-b { opacity: 0; }
.la-bed .la-bed__fx-breath { transform-box: view-box; transform-origin: 15px 7.500px; }
.la-bed:hover .la-bed__fx-who, .la-bed.la-on .la-bed__fx-who { animation: la-bed-fx-who 1300ms both; }
.la-bed:hover .la-bed__fx-breath, .la-bed.la-on .la-bed__fx-breath { animation: la-bed-fx-breath 1300ms both; }
.la-bed:hover .la-bed__fx-z-a, .la-bed.la-on .la-bed__fx-z-a { animation: la-bed-fx-z-a 1300ms both; }
.la-bed:hover .la-bed__fx-z-b, .la-bed.la-on .la-bed__fx-z-b { animation: la-bed-fx-z-b 1300ms both; }
@keyframes la-bed-fx-who {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(0, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  81.54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.08% { opacity: 1; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  93.15% { opacity: 0; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 5px); }
}
@keyframes la-bed-fx-breath {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.38% { opacity: 1; transform: scale(1, 1.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.69% { opacity: 1; transform: scale(1, 1.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.54% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93.15% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-bed-fx-z-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23.08% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  49.23% { opacity: 1; transform: translate(1.5px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.92% { opacity: 0; transform: translate(1.8px, -4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(1.8px, -4px); }
}
@keyframes la-bed-fx-z-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  56.15% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  76.92% { opacity: 1; transform: translate(1.5px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.85% { opacity: 0; transform: translate(1.8px, -4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(1.8px, -4px); }
}
@media (prefers-reduced-motion: reduce) { .la-bed .la-bed__fx-who, .la-bed .la-bed__fx-breath, .la-bed .la-bed__fx-z-a, .la-bed .la-bed__fx-z-b { animation: none !important; } }
`

export function BedIcon({ size = 24, animate, className, ...props }: BedIconProps) {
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
      className={`la-bed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bed-under-${id}`}><rect x="-12" y="-12" width="48" height="19.5" fill="#fff" stroke="none" /></mask>
      </defs>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
      <g mask={`url(#la-bed-under-${id})`}>
        <g className="la-bed__fx-who">
          <circle fill="currentColor" stroke="none" className="la-bed__fx-who-head" cx="6.5" cy="5.1" r="2.3" />
          <path className="la-bed__fx-breath" fill="currentColor" stroke="none" d="M10 8c0-2.3 1.5-3.3 3.5-3.3h3c2.2 0 4 1.2 4 3.3z" />
        </g>
      </g>
      <path className="la-bed__fx-z-a" strokeWidth={1.7} d="M9.2 -0.4h3l-3 3h3" />
      <path className="la-bed__fx-z-b" strokeWidth={1.7} d="M9.2 -0.4h3l-3 3h3" />
    </svg>
  )
}

export default BedIcon
