import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BedSingleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast asleep: a head pops up from under the blanket onto the pillow and settles in with slow breaths, and Zs drift
// up out of the corner, one with each breath; then it slips back under.
const css = `
.la-bed-single .la-bed-single__fx-head, .la-bed-single .la-bed-single__fx-z-a, .la-bed-single .la-bed-single__fx-z-b { opacity: 0; }
.la-bed-single .la-bed-single__fx-z-a { transform-box: fill-box; transform-origin: center; }
.la-bed-single .la-bed-single__fx-z-b { transform-box: fill-box; transform-origin: center; }
.la-bed-single:hover .la-bed-single__fx-head, .la-bed-single.la-on .la-bed-single__fx-head { animation: la-bed-single-fx-head 1300ms both; }
.la-bed-single:hover .la-bed-single__fx-z-a, .la-bed-single.la-on .la-bed-single__fx-z-a { animation: la-bed-single-fx-z-a 1300ms both; }
.la-bed-single:hover .la-bed-single__fx-z-b, .la-bed-single.la-on .la-bed-single__fx-z-b { animation: la-bed-single-fx-z-b 1300ms both; }
@keyframes la-bed-single-fx-head {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(0, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.38% { opacity: 1; transform: translate(0, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.23% { opacity: 1; transform: translate(0, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.54% { opacity: 1; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  91.62% { opacity: 0; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 5px); }
}
@keyframes la-bed-single-fx-z-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23.08% { opacity: 1; transform: translate(-1px, 2px) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.31% { opacity: 1; transform: none; animation-timing-function: linear; }
  47.69% { opacity: 1; transform: translate(0, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.38% { opacity: 1; transform: translate(0, -3px) scale(0.5); animation-timing-function: steps(1, end); }
  55.46% { opacity: 0; transform: translate(0, -3px) scale(0.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -3px) scale(0.5); }
}
@keyframes la-bed-single-fx-z-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.85% { opacity: 1; transform: translate(-1px, 2px) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.08% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.46% { opacity: 1; transform: translate(0, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.15% { opacity: 1; transform: translate(0, -3px) scale(0.5); animation-timing-function: steps(1, end); }
  86.23% { opacity: 0; transform: translate(0, -3px) scale(0.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, -3px) scale(0.5); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-single .la-bed-single__fx-head, .la-bed-single .la-bed-single__fx-z-a, .la-bed-single .la-bed-single__fx-z-b { animation: none !important; } }
`

export function BedSingleIcon({ size = 24, animate, className, ...props }: BedSingleIconProps) {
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
      className={`la-bed-single${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bed-single-under-${id}`}><rect x="-12" y="-12" width="48" height="21.5" fill="#fff" stroke="none" /></mask>
      </defs>
      <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
      <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M3 18h18" />
      <g mask={`url(#la-bed-single-under-${id})`}><circle className="la-bed-single__fx-head" fill="currentColor" stroke="none" cx="12" cy="8.7" r="2.6" /></g>
      <path className="la-bed-single__fx-z-a" strokeWidth={1.6} d="M20.4 3.2h2.6l-2.6 2.6h2.6" />
      <path className="la-bed-single__fx-z-b" strokeWidth={1.6} d="M20.4 3.2h2.6l-2.6 2.6h2.6" />
    </svg>
  )
}

export default BedSingleIcon
