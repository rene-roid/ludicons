import { type SVGProps, useId } from 'react'

export interface SquareMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One less, and one less, and one less: the box fills up solid with a white minus on it, then the button is pressed
// three times and every press takes a third of the ink away, until it is empty (square-plus counts the other way).
const css = `
.la-square-minus .la-square-minus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-minus .la-square-minus__fx-flood { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-minus:hover .la-square-minus__button, .la-square-minus.la-on .la-square-minus__button { animation: la-square-minus-press 1.05s both; }
.la-square-minus:hover .la-square-minus__sign, .la-square-minus.la-on .la-square-minus__sign { animation: la-square-minus-tap 1.05s both; }
.la-square-minus:hover .la-square-minus__level, .la-square-minus.la-on .la-square-minus__level { animation: la-square-minus-level 1.05s both; }
.la-square-minus:hover .la-square-minus__fx-flood, .la-square-minus.la-on .la-square-minus__fx-flood { animation: la-square-minus-flood 1.05s both; }
@keyframes la-square-minus-press {
  0% { transform: none; animation-timing-function: linear; }
  24.55% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translate(0px, 1px); animation-timing-function: linear; }
  31.82% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  43.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.09% { transform: translate(0px, 1px); animation-timing-function: linear; }
  50.91% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.09% { transform: none; animation-timing-function: linear; }
  62.73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.18% { transform: translate(0px, 1px); animation-timing-function: linear; }
  70% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.18%, 100% { transform: none; }
}
@keyframes la-square-minus-tap {
  0% { transform: none; animation-timing-function: linear; }
  24.55% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: scale(0.74); animation-timing-function: linear; }
  31.82% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.91% { transform: none; animation-timing-function: linear; }
  43.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.09% { transform: scale(0.74); animation-timing-function: linear; }
  50.91% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: none; animation-timing-function: linear; }
  62.73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.18% { transform: scale(0.74); animation-timing-function: linear; }
  70% { transform: scale(0.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.09%, 100% { transform: none; }
}
@keyframes la-square-minus-level {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41.82% { transform: translate(0px, 9.3px); animation-timing-function: linear; }
  49.09% { transform: translate(0px, 9.3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60.91% { transform: translate(0px, 14.7px); animation-timing-function: linear; }
  68.18% { transform: translate(0px, 14.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  90.91%, 100% { transform: none; }
}
@keyframes la-square-minus-flood {
  0% { transform: scale(0); animation-timing-function: linear; }
  0.91% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.09% { transform: none; animation-timing-function: steps(1, end); }
  87.27%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-minus .la-square-minus__button, .la-square-minus .la-square-minus__sign, .la-square-minus .la-square-minus__level, .la-square-minus .la-square-minus__fx-flood { animation: none !important; } }
`

export function SquareMinusIcon({ size = 24, animate, className, ...props }: SquareMinusIconProps) {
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
      className={`la-square-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-minus-level-${uid}`}>
          <rect className="la-square-minus__level" x="0" y="0" width="24" height="24" />
        </clipPath>
        <mask id={`la-square-minus-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-square-minus-level-${uid})`}>
            <rect className="la-square-minus__fx-flood" x="2" y="2" width="20" height="20" rx="3" fill="#000" stroke="none" />
          </g>
        </mask>
        <mask id={`la-square-minus-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-square-minus__sign">
              <path d="M8 12h8" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-square-minus__button">
        <g mask={`url(#la-square-minus-dry-${uid})`}>
          <g className="la-square-minus__sign">
            <path d="M8 12h8" />
          </g>
        </g>
        <g mask={`url(#la-square-minus-wet-${uid})`}>
          <g clipPath={`url(#la-square-minus-level-${uid})`}>
            <rect className="la-square-minus__fx-flood" x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none" />
          </g>
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </g>
    </svg>
  )
}

export default SquareMinusIcon
