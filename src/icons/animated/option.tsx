import { type SVGProps, useId } from 'react'

export interface OptionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Railway points: a train comes in on the top line and takes the usual way down to the bottom one; the points are
// thrown, the slope lets go and the top line joins up, and the next train takes the other option, straight on. Then
// they are thrown back.
const css = `
.la-option .la-option__fx-stub, .la-option .la-option__fx-train, .la-option .la-option__fx-express, .la-option .la-option__fx-lights, .la-option .la-option__fx-lights-b, .la-option .la-option__fx-points, .la-option .la-option__fx-bridge { opacity: 0; }
.la-option:hover .la-option__way, .la-option.la-on .la-option__way { animation: la-option-way 1.14s both; }
.la-option:hover .la-option__fx-stub, .la-option.la-on .la-option__fx-stub { animation: la-option-prop-stub 1.14s both; }
.la-option:hover .la-option__fx-points, .la-option.la-on .la-option__fx-points { animation: la-option-prop-points 1.14s both; }
.la-option:hover .la-option__fx-bridge, .la-option.la-on .la-option__fx-bridge { animation: la-option-prop-bridge 1.14s both; }
.la-option:hover .la-option__fx-train, .la-option.la-on .la-option__fx-train { animation: la-option-prop-train 1.14s both; }
.la-option:hover .la-option__fx-express, .la-option.la-on .la-option__fx-express { animation: la-option-prop-express 1.14s both; }
.la-option:hover .la-option__fx-lights, .la-option.la-on .la-option__fx-lights { animation: la-option-prop-lights 1.14s both; }
.la-option:hover .la-option__fx-lights-b, .la-option.la-on .la-option__fx-lights-b { animation: la-option-prop-lights-b 1.14s both; }
@keyframes la-option-way {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.86% { opacity: 0; animation-timing-function: steps(1, end); }
  92.98% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-option-prop-stub {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.86% { opacity: 1; animation-timing-function: steps(1, end); }
  92.98% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-option-prop-points {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  43.86% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.75% { opacity: 1; stroke-dashoffset: -5.5; animation-timing-function: linear; }
  85.09% { opacity: 1; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.98% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  93.07%, 100% { opacity: 0; stroke-dashoffset: 0; }
}
@keyframes la-option-prop-bridge {
  0% { opacity: 0; stroke-dashoffset: 6; animation-timing-function: steps(1, end); }
  44.74% { opacity: 1; stroke-dashoffset: 5.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.63% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.09% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.11% { opacity: 1; stroke-dashoffset: 5.6; animation-timing-function: steps(1, end); }
  92.19%, 100% { opacity: 0; stroke-dashoffset: 6; }
}
@keyframes la-option-prop-train {
  0% { opacity: 1; stroke-width: 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.39% { opacity: 1; stroke-width: 5.6; stroke-dashoffset: 0; animation-timing-function: linear; }
  39.47% { opacity: 1; stroke-width: 5.6; stroke-dashoffset: -27.2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.86% { opacity: 1; stroke-width: 2; stroke-dashoffset: -27.2; animation-timing-function: steps(1, end); }
  43.95%, 100% { opacity: 0; stroke-width: 2; stroke-dashoffset: -27.2; }
}
@keyframes la-option-prop-express {
  0% { opacity: 0; stroke-width: 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.63% { opacity: 1; stroke-width: 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.02% { opacity: 1; stroke-width: 5.6; stroke-dashoffset: 0; animation-timing-function: linear; }
  80.7% { opacity: 1; stroke-width: 5.6; stroke-dashoffset: -14.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.09% { opacity: 1; stroke-width: 2; stroke-dashoffset: -14.6; animation-timing-function: steps(1, end); }
  85.18%, 100% { opacity: 0; stroke-width: 2; stroke-dashoffset: -14.6; }
}
@keyframes la-option-prop-lights {
  0% { opacity: 0; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  3.51% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  4.39% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: linear; }
  39.47% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: -26.9; animation-timing-function: steps(1, end); }
  42.11%, 100% { opacity: 0; stroke-width: 2.2; stroke-dashoffset: -26.9; }
}
@keyframes la-option-prop-lights-b {
  0% { opacity: 0; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  56.14% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  57.02% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: 0.3; animation-timing-function: linear; }
  80.7% { opacity: 1; stroke-width: 2.2; stroke-dashoffset: -14.3; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; stroke-width: 2.2; stroke-dashoffset: -14.3; }
}
@media (prefers-reduced-motion: reduce) { .la-option .la-option__way, .la-option .la-option__fx-stub, .la-option .la-option__fx-points, .la-option .la-option__fx-bridge, .la-option .la-option__fx-train, .la-option .la-option__fx-express, .la-option .la-option__fx-lights, .la-option .la-option__fx-lights-b { animation: none !important; } }
`

export function OptionIcon({ size = 24, animate, className, ...props }: OptionIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lightsId = `la-option-lights-${uid}`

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
      className={`la-option${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={lightsId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-option__fx-lights" stroke="black" strokeLinecap="butt" strokeDasharray="1.5 1 1.5 90" d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
          <path className="la-option__fx-lights-b" stroke="black" strokeLinecap="butt" strokeDasharray="1.5 1 1.5 90" d="M3 3h18" />
        </mask>
      </defs>
      <g mask={`url(#${lightsId})`}>
      <path d="M14 3h7" />
      <path className="la-option__way" d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
      <path className="la-option__fx-stub" d="M3 3h5" />
      <path className="la-option__fx-points" strokeDasharray="25.2 60" d="M8.28 3a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
      <path className="la-option__fx-bridge" strokeDasharray="6 60" d="M14 3H8" />
        <path className="la-option__fx-train" strokeDasharray="3.4 90" d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
        <path className="la-option__fx-express" strokeDasharray="3.4 90" d="M3 3h18" />
      </g>
    </svg>
  )
}

export default OptionIcon
