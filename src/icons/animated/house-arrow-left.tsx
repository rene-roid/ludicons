import { type SVGProps, useId } from 'react'

export interface HouseArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Coming home: night comes down and the house is dark. The arrow winds back and darts in through the doorway, the
// front door swings shut behind it and a light goes on in the attic; then it is day again, the door opens and the
// next arrow comes in from the right.
const css = `
.la-house-arrow-left .la-house-arrow-left__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-arrow-left .la-house-arrow-left__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-arrow-left .la-house-arrow-left__fx-lamp { opacity: 0; }
.la-house-arrow-left .la-house-arrow-left__fx-next, .la-house-arrow-left .la-house-arrow-left__fx-tail { opacity: 0; }
.la-house-arrow-left .la-house-arrow-left__fx-tail { opacity: 0; }
.la-house-arrow-left:hover .la-house-arrow-left__arrow, .la-house-arrow-left.la-on .la-house-arrow-left__arrow { animation: la-house-arrow-left-enter 1.3s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-door, .la-house-arrow-left.la-on .la-house-arrow-left__fx-door { animation: la-house-arrow-left-door 1.3s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-night, .la-house-arrow-left.la-on .la-house-arrow-left__fx-night { animation: la-house-arrow-left-night 1.3s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-lamp, .la-house-arrow-left.la-on .la-house-arrow-left__fx-lamp { animation: la-house-arrow-left-lamp-show 1.3s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-tail, .la-house-arrow-left.la-on .la-house-arrow-left__fx-tail { animation: la-house-arrow-left-tail-show 1.3s both; }
.la-house-arrow-left:hover .la-house-arrow-left__fx-next, .la-house-arrow-left.la-on .la-house-arrow-left__fx-next { animation: la-house-arrow-left-next 1.3s both; }
@keyframes la-house-arrow-left-enter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38% { opacity: 1; transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30% { opacity: 1; transform: translate(-13px, 0px); animation-timing-function: steps(1, end); }
  30.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  95.38%, 100% { opacity: 1; transform: none; }
}
@keyframes la-house-arrow-left-door {
  0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: linear; }
  24.62% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  36.15% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: linear; }
  66.15% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  76.92%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-arrow-left-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  66.15% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.38%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-arrow-left-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40.77% { opacity: 1; animation-timing-function: steps(1, end); }
  69.23%, 100% { opacity: 0; }
}
@keyframes la-house-arrow-left-tail-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  73.85% { opacity: 1; animation-timing-function: steps(1, end); }
  95.46%, 100% { opacity: 0; }
}
@keyframes la-house-arrow-left-next {
  0% { opacity: 0; transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  73.85% { opacity: 1; transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.54% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.46%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-arrow-left .la-house-arrow-left__arrow, .la-house-arrow-left .la-house-arrow-left__fx-door, .la-house-arrow-left .la-house-arrow-left__fx-night, .la-house-arrow-left .la-house-arrow-left__fx-lamp, .la-house-arrow-left .la-house-arrow-left__fx-tail, .la-house-arrow-left .la-house-arrow-left__fx-next { animation: none !important; } }
`

export function HouseArrowLeftIcon({ size = 24, animate, className, ...props }: HouseArrowLeftIconProps) {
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
      className={`la-house-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-arrow-left-doorway-${uid}`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`la-house-arrow-left-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-arrow-left-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9 13h13v9H9z" />
          <rect className="la-house-arrow-left__fx-lamp" x="10.2" y="5.7" width="3.6" height="3.6" rx=".5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-house-arrow-left-inside-${uid}`}>
          <path d="M10 0h14v24H10z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-house-arrow-left-lit-${uid})`}>
        <g clipPath={`url(#la-house-arrow-left-house-${uid})`}>
          <path className="la-house-arrow-left__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g clipPath={`url(#la-house-arrow-left-doorway-${uid})`} fill="currentColor" stroke="none">
        <path className="la-house-arrow-left__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
      </g>
      <path d="M12.343 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v2.354" />
      <path d="M9 21v-8a1 1 0 0 1 1-.999h4a1 1 0 0 1 .857.485" />
      {/* the arrow passes behind the far door post */}
      <g clipPath={`url(#la-house-arrow-left-inside-${uid})`}>
        <g className="la-house-arrow-left__arrow">
          <path d="m18 15-3 3" />
          <path d="M21 18h-6l3 3" />
        </g>
      </g>
      {/* the next arrow: its head runs out of a short tail */}
      <path className="la-house-arrow-left__fx-tail" d="M21 18h-3" />
      <path className="la-house-arrow-left__fx-next" d="m18 15-3 3 3 3M15 18h3" />
    </svg>
  )
}

export default HouseArrowLeftIcon
