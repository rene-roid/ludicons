import { type SVGProps, useId } from 'react'

export interface WhistleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Foul! A breath rushes in at the mouthpiece and fills the whistle solid, the pea inside goes whirling round, and
// two shrill blasts shoot out of the slot; then the air goes out of it.
const css = `
.la-whistle .la-whistle__fx-solid { opacity: 0; }
.la-whistle .la-whistle__fx-solid-pea { transform-box: view-box; transform-origin: 8.6px 13.6px; }
.la-whistle .la-whistle__whistle { transform-box: view-box; transform-origin: 9px 13px; }
.la-whistle .la-whistle__fx-blast { opacity: 0; }
.la-whistle:hover .la-whistle__air, .la-whistle.la-on .la-whistle__air { animation: la-whistle-breath 1.1s both; }
.la-whistle:hover .la-whistle__fx-solid, .la-whistle.la-on .la-whistle__fx-solid { animation: la-whistle-solid-show 1.1s both; }
.la-whistle:hover .la-whistle__fx-solid-pea, .la-whistle.la-on .la-whistle__fx-solid-pea { animation: la-whistle-whirl 1.1s both; }
.la-whistle:hover .la-whistle__whistle, .la-whistle.la-on .la-whistle__whistle { animation: la-whistle-shrill 1.1s both; }
.la-whistle:hover .la-whistle__fx-blast, .la-whistle.la-on .la-whistle__fx-blast { animation: la-whistle-blast-show 1.1s both; }
@keyframes la-whistle-breath {
  0% { transform: none; animation-timing-function: linear; }
  3.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { transform: translate(-23px, 0px); animation-timing-function: linear; }
  77.5% { transform: translate(-23px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5% { transform: translate(-46px, 0px); animation-timing-function: steps(1, end); }
  92.58%, 100% { transform: none; }
}
@keyframes la-whistle-solid-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.17% { opacity: 1; animation-timing-function: steps(1, end); }
  92.67%, 100% { opacity: 0; }
}
@keyframes la-whistle-whirl {
  0% { transform: none; animation-timing-function: linear; }
  16.67% { transform: none; animation-timing-function: cubic-bezier(.4, .1, .8, .9); }
  33.33% { transform: rotate(300deg); animation-timing-function: linear; }
  70.83% { transform: rotate(1260deg); animation-timing-function: cubic-bezier(.2, .3, .5, 1); }
  83.33%, 100% { transform: rotate(1440deg); }
}
@keyframes la-whistle-shrill {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: linear; }
  27.5% { transform: translate(0px, 0.3px) rotate(2.6deg); animation-timing-function: linear; }
  31.67% { transform: translate(0px, -0.3px) rotate(-2.6deg); animation-timing-function: linear; }
  35.83% { transform: translate(0px, 0.3px) rotate(2.6deg); animation-timing-function: linear; }
  40% { transform: translate(0px, -0.3px) rotate(-2.6deg); animation-timing-function: linear; }
  42.5% { transform: none; animation-timing-function: linear; }
  50% { transform: none; animation-timing-function: linear; }
  52.5% { transform: translate(0px, 0.3px) rotate(2.6deg); animation-timing-function: linear; }
  56.67% { transform: translate(0px, -0.3px) rotate(-2.6deg); animation-timing-function: linear; }
  60.83% { transform: translate(0px, 0.3px) rotate(2.6deg); animation-timing-function: linear; }
  65% { transform: translate(0px, -0.3px) rotate(-2.6deg); animation-timing-function: linear; }
  67.5%, 100% { transform: none; }
}
@keyframes la-whistle-blast-show {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 40% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { opacity: 1; stroke-width: .7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 66% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-whistle .la-whistle__air, .la-whistle .la-whistle__fx-solid, .la-whistle .la-whistle__fx-solid-pea, .la-whistle .la-whistle__whistle, .la-whistle .la-whistle__fx-blast { animation: none !important; } }
`

export function WhistleIcon({ size = 24, animate, className, ...props }: WhistleIconProps) {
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
      className={`la-whistle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-whistle-air-${uid}`}>
          <path className="la-whistle__air" d="M23 0h23v24H23z" />
        </clipPath>
        <clipPath id={`la-whistle-empty-${uid}`}>
          <path className="la-whistle__air" d="M-23 0h46v24h-46zM46 0h46v24H46z" />
        </clipPath>
        <mask id={`la-whistle-pea-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" d="M10 5v2.4" />
          <circle className="la-whistle__fx-solid-pea" cx="8.6" cy="16.5" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-whistle__whistle">
        <g clipPath={`url(#la-whistle-empty-${uid})`}>
          <path d="M10 6v4" />
        </g>
        <path d="M21 6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.675A7 7 0 1 1 9 6z" />
        <g clipPath={`url(#la-whistle-air-${uid})`}>
          <path className="la-whistle__fx-solid" mask={`url(#la-whistle-pea-${uid})`} fill="currentColor" d="M21 6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.675A7 7 0 1 1 9 6z" />
        </g>
      </g>
      <path className="la-whistle__fx-blast" d="M10 3.2V1M6.2 3.4 4.8 1.4M13.8 3.4l1.4-2" />
    </svg>
  )
}

export default WhistleIcon
