import { type SVGProps, useId } from 'react'

export interface HouseArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading out: the arrow is still at home. It goes back in and the door shuts behind it as night comes down, dark
// but for the light in the attic; then the lamp goes out, the door is thrown open and the arrow shoots out through
// it to the right, and it is day again.
const css = `
.la-house-arrow-right .la-house-arrow-right__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-arrow-right .la-house-arrow-right__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-arrow-right .la-house-arrow-right__fx-lamp { opacity: 0; }
.la-house-arrow-right:hover .la-house-arrow-right__arrow, .la-house-arrow-right.la-on .la-house-arrow-right__arrow { animation: la-house-arrow-right-leave 1.3s both; }
.la-house-arrow-right:hover .la-house-arrow-right__fx-door, .la-house-arrow-right.la-on .la-house-arrow-right__fx-door { animation: la-house-arrow-right-door 1.3s both; }
.la-house-arrow-right:hover .la-house-arrow-right__fx-night, .la-house-arrow-right.la-on .la-house-arrow-right__fx-night { animation: la-house-arrow-right-night 1.3s both; }
.la-house-arrow-right:hover .la-house-arrow-right__fx-lamp, .la-house-arrow-right.la-on .la-house-arrow-right__fx-lamp { animation: la-house-arrow-right-lamp-show 1.3s both; }
@keyframes la-house-arrow-right-leave {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  15.38% { transform: translate(-13px, 0px); animation-timing-function: linear; }
  61.54% { transform: translate(-13px, 0px); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  81.54%, 100% { transform: none; }
}
@keyframes la-house-arrow-right-door {
  0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: linear; }
  10% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  22.31% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: linear; }
  56.92% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  66.15%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-arrow-right-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  6.15% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  71.54% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.77%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-arrow-right-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.23% { opacity: 1; animation-timing-function: steps(1, end); }
  53.08%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house-arrow-right .la-house-arrow-right__arrow, .la-house-arrow-right .la-house-arrow-right__fx-door, .la-house-arrow-right .la-house-arrow-right__fx-night, .la-house-arrow-right .la-house-arrow-right__fx-lamp { animation: none !important; } }
`

export function HouseArrowRightIcon({ size = 24, animate, className, ...props }: HouseArrowRightIconProps) {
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
      className={`la-house-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-arrow-right-doorway-${uid}`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`la-house-arrow-right-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-arrow-right-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9 13h13v9H9z" />
          <rect className="la-house-arrow-right__fx-lamp" x="10.2" y="5.7" width="3.6" height="3.6" rx=".5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-house-arrow-right-inside-${uid}`}>
          <path d="M10 0h14v24H10z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-house-arrow-right-lit-${uid})`}>
        <g clipPath={`url(#la-house-arrow-right-house-${uid})`}>
          <path className="la-house-arrow-right__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g clipPath={`url(#la-house-arrow-right-doorway-${uid})`} fill="currentColor" stroke="none">
        <path className="la-house-arrow-right__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
      </g>
      <path d="M12.353 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v2.344" />
      <path d="M14.87 12.508A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8" />
      <g clipPath={`url(#la-house-arrow-right-inside-${uid})`}>
        <g className="la-house-arrow-right__arrow">
          <path d="m17.999 21 3-3h-6" />
          <path d="m20.999 18-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default HouseArrowRightIcon
