import { type SVGProps, useId } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One less, and one less, and one less: the ring fills up solid with a white minus on it, then the button is pressed
// three times and every press takes a third of the ink away, until it is empty (circle-plus counts the other way).
const css = `
.la-circle-minus .la-circle-minus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-minus .la-circle-minus__fx-flood { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-minus:hover .la-circle-minus__button, .la-circle-minus.la-on .la-circle-minus__button { animation: la-circle-minus-press 1.1s both; }
.la-circle-minus:hover .la-circle-minus__sign, .la-circle-minus.la-on .la-circle-minus__sign { animation: la-circle-minus-tap 1.1s both; }
.la-circle-minus:hover .la-circle-minus__level, .la-circle-minus.la-on .la-circle-minus__level { animation: la-circle-minus-level 1.1s both; }
.la-circle-minus:hover .la-circle-minus__fx-flood, .la-circle-minus.la-on .la-circle-minus__fx-flood { animation: la-circle-minus-flood 1.1s both; }
@keyframes la-circle-minus-press {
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
@keyframes la-circle-minus-tap {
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
@keyframes la-circle-minus-level {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41.82% { transform: translate(0px, 8.7px); animation-timing-function: linear; }
  49.09% { transform: translate(0px, 8.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60.91% { transform: translate(0px, 15.3px); animation-timing-function: linear; }
  68.18% { transform: translate(0px, 15.3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  90.91%, 100% { transform: none; }
}
@keyframes la-circle-minus-flood {
  0% { transform: scale(0); animation-timing-function: linear; }
  0.91% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.09% { transform: none; animation-timing-function: steps(1, end); }
  87.27%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-minus .la-circle-minus__button, .la-circle-minus .la-circle-minus__sign, .la-circle-minus .la-circle-minus__level, .la-circle-minus .la-circle-minus__fx-flood { animation: none !important; } }
`

export function CircleMinusIcon({ size = 24, animate, className, ...props }: CircleMinusIconProps) {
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
      className={`la-circle-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-circle-minus-level-${uid}`}>
          <rect className="la-circle-minus__level" x="0" y="0" width="24" height="24" />
        </clipPath>
        <mask id={`la-circle-minus-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-circle-minus-level-${uid})`}>
            <circle className="la-circle-minus__fx-flood" cx="12" cy="12" r="11" fill="#000" stroke="none" />
          </g>
        </mask>
        <mask id={`la-circle-minus-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <circle cx="12" cy="12" r="10.5" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-minus__sign">
              <path d="M8 12h8" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-circle-minus__button">
        <g mask={`url(#la-circle-minus-dry-${uid})`}>
          <g className="la-circle-minus__sign">
            <path d="M8 12h8" />
          </g>
        </g>
        <g mask={`url(#la-circle-minus-wet-${uid})`}>
          <g clipPath={`url(#la-circle-minus-level-${uid})`}>
            <circle className="la-circle-minus__fx-flood" cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
        <circle cx="12" cy="12" r="10" />
      </g>
    </svg>
  )
}

export default CircleMinusIcon
