import { type SVGProps, useId } from 'react'

export interface SquarePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, and one more, and one more: the button is pressed three times and every press adds another third of ink,
// the plus turning white where it is under, until the box is full to the brim; then the ink clears from the middle
// (square-minus counts the other way).
const css = `
.la-square-plus .la-square-plus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-plus .la-square-plus__fx-level { opacity: 0; }
.la-square-plus .la-square-plus__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-plus:hover .la-square-plus__button, .la-square-plus.la-on .la-square-plus__button { animation: la-square-plus-press 1.25s both; }
.la-square-plus:hover .la-square-plus__fx-level, .la-square-plus.la-on .la-square-plus__fx-level { animation: la-square-plus-level 1.25s both, la-square-plus-level-show 1.25s both; }
.la-square-plus:hover .la-square-plus__fx-hole, .la-square-plus.la-on .la-square-plus__fx-hole { animation: la-square-plus-clear 1.25s both; }
.la-square-plus:hover .la-square-plus__sign, .la-square-plus.la-on .la-square-plus__sign { animation: la-square-plus-tap 1.25s both; }
@keyframes la-square-plus-press {
  0% { transform: none; animation-timing-function: linear; }
  3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8% { transform: translate(0px, 1px); animation-timing-function: linear; }
  9.6% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.8% { transform: none; animation-timing-function: linear; }
  22.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2% { transform: translate(0px, 1px); animation-timing-function: linear; }
  28.8% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: none; animation-timing-function: linear; }
  41.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4% { transform: translate(0px, 1px); animation-timing-function: linear; }
  48% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2%, 100% { transform: none; }
}
@keyframes la-square-plus-level {
  0% { transform: translate(0px, 23.5px); animation-timing-function: linear; }
  8% { transform: translate(0px, 23.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18.4% { transform: translate(0px, 14.7px); animation-timing-function: linear; }
  27.2% { transform: translate(0px, 14.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  37.6% { transform: translate(0px, 9.3px); animation-timing-function: linear; }
  46.4% { transform: translate(0px, 9.3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56.8% { transform: none; animation-timing-function: linear; }
  93.2% { transform: none; animation-timing-function: steps(1, end); }
  93.28%, 100% { transform: translate(0px, 23.5px); }
}
@keyframes la-square-plus-level-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.4% { opacity: 1; animation-timing-function: steps(1, end); }
  99.92%, 100% { opacity: 0; }
}
@keyframes la-square-plus-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  73.6% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8% { transform: none; animation-timing-function: steps(1, end); }
  93.2%, 100% { transform: scale(0); }
}
@keyframes la-square-plus-tap {
  0% { transform: none; animation-timing-function: linear; }
  3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8% { transform: scale(0.74); animation-timing-function: linear; }
  9.6% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6% { transform: none; animation-timing-function: linear; }
  22.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2% { transform: scale(0.74); animation-timing-function: linear; }
  28.8% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { transform: none; animation-timing-function: linear; }
  41.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4% { transform: scale(0.74); animation-timing-function: linear; }
  48% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: scale(1.2); animation-timing-function: linear; }
  72% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-plus .la-square-plus__button, .la-square-plus .la-square-plus__fx-level, .la-square-plus .la-square-plus__fx-hole, .la-square-plus .la-square-plus__sign { animation: none !important; } }
`

export function SquarePlusIcon({ size = 24, animate, className, ...props }: SquarePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-plus-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <rect className="la-square-plus__fx-level" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
          <rect className="la-square-plus__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-square-plus-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#fff" stroke="none" />
          <rect className="la-square-plus__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-square-plus__sign">
              <path d="M8 12h8" />
              <path d="M12 8v8" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-square-plus__button">
        <g mask={`url(#la-square-plus-dry-${uid})`}>
          <g className="la-square-plus__sign">
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </g>
        </g>
        <g mask={`url(#la-square-plus-wet-${uid})`}>
          <rect className="la-square-plus__fx-level" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </g>
    </svg>
  )
}

export default SquarePlusIcon
