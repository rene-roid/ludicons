import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BedDoublePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tucked in together: two heads pop up from under the blanket, one on each pillow, and a heart swells up on the
// blanket between them and beats twice; then they slip back under.
const css = `
.la-bed-double-playful .la-bed-double-playful__fx-head-l, .la-bed-double-playful .la-bed-double-playful__fx-head-r, .la-bed-double-playful .la-bed-double-playful__fx-heart { opacity: 0; }
.la-bed-double-playful .la-bed-double-playful__fx-heart { transform-box: view-box; transform-origin: 12px 14.200px; }
.la-bed-double-playful:hover .la-bed-double-playful__fx-head-l, .la-bed-double-playful.la-on .la-bed-double-playful__fx-head-l { animation: la-bed-double-playful-fx-head-l 1300ms both; }
.la-bed-double-playful:hover .la-bed-double-playful__fx-head-r, .la-bed-double-playful.la-on .la-bed-double-playful__fx-head-r { animation: la-bed-double-playful-fx-head-r 1300ms both; }
.la-bed-double-playful:hover .la-bed-double-playful__fx-heart, .la-bed-double-playful.la-on .la-bed-double-playful__fx-heart { animation: la-bed-double-playful-fx-heart 1300ms both; }
@keyframes la-bed-double-playful-fx-head-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(0, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.77% { opacity: 1; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  90.85% { opacity: 0; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 5px); }
}
@keyframes la-bed-double-playful-fx-head-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10.77% { opacity: 1; transform: translate(0, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.77% { opacity: 1; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  90.85% { opacity: 0; transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 5px); }
}
@keyframes la-bed-double-playful-fx-heart {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.23% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.77% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61.54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.15% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  83.15% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.3); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-double-playful .la-bed-double-playful__fx-head-l, .la-bed-double-playful .la-bed-double-playful__fx-head-r, .la-bed-double-playful .la-bed-double-playful__fx-heart { animation: none !important; } }
`

export function BedDoublePlayfulIcon({ size = 24, animate, className, ...props }: BedDoublePlayfulIconProps) {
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
      className={`la-bed-double-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bed-double-playful-under-${id}`}><rect x="-12" y="-12" width="48" height="21.5" fill="#fff" stroke="none" /></mask>
      </defs>
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
      <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <path d="M12 4v6" />
      <path d="M2 18h20" />
      <g mask={`url(#la-bed-double-playful-under-${id})`}>
        <circle className="la-bed-double-playful__fx-head-l" fill="currentColor" stroke="none" cx="8" cy="8.3" r="2.1" />
        <circle className="la-bed-double-playful__fx-head-r" fill="currentColor" stroke="none" cx="16" cy="8.3" r="2.1" />
      </g>
      <path className="la-bed-double-playful__fx-heart" fill="currentColor" stroke="none" d="M12 16.5c-2-1.4-2.7-2.3-2.7-3.3a1.45 1.45 0 0 1 2.7-.8 1.45 1.45 0 0 1 2.7.8c0 1-.7 1.9-2.7 3.3z" />
    </svg>
  )
}

export default BedDoublePlayfulIcon
