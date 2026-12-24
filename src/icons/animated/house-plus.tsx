import { type SVGProps, useId } from 'react'

export interface HousePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more thing for the house: night comes down, the plus winds back and turns with a click, and a chimney pops up
// out of the roof; it clicks again and the fire is lit: the attic glows and smoke puffs out of the chimney. Then it
// is day again and the chimney goes back in.
const css = `
.la-house-plus { overflow: visible; }
.la-house-plus .la-house-plus__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-plus .la-house-plus__fx-lamp { opacity: 0; }
.la-house-plus .la-house-plus__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-house-plus .la-house-plus__fx-chimney { opacity: 0; transform: translateY(5px); }
.la-house-plus .la-house-plus__fx-puff-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-house-plus .la-house-plus__fx-puff-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-house-plus:hover .la-house-plus__fx-night, .la-house-plus.la-on .la-house-plus__fx-night { animation: la-house-plus-night 1.3s both; }
.la-house-plus:hover .la-house-plus__fx-lamp, .la-house-plus.la-on .la-house-plus__fx-lamp { animation: la-house-plus-lamp-show 1.3s both; }
.la-house-plus:hover .la-house-plus__plus, .la-house-plus.la-on .la-house-plus__plus { animation: la-house-plus-click 1.3s both; }
.la-house-plus:hover .la-house-plus__fx-chimney, .la-house-plus.la-on .la-house-plus__fx-chimney { animation: la-house-plus-chimney 1.3s both; }
.la-house-plus:hover .la-house-plus__fx-puff-a, .la-house-plus.la-on .la-house-plus__fx-puff-a { animation: la-house-plus-puff-a 1.3s both; }
.la-house-plus:hover .la-house-plus__fx-puff-b, .la-house-plus.la-on .la-house-plus__fx-puff-b { animation: la-house-plus-puff-b 1.3s both; }
@keyframes la-house-plus-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  69.23% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.46%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-plus-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.15% { opacity: 1; animation-timing-function: steps(1, end); }
  66.92%, 100% { opacity: 0; }
}
@keyframes la-house-plus-click {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { transform: rotate(-20deg); animation-timing-function: linear; }
  16.15% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  29.23% { transform: rotate(90deg); animation-timing-function: linear; }
  36.15% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  47.69% { transform: rotate(180deg); animation-timing-function: linear; }
  99.23% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-house-plus-chimney {
  0% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: linear; }
  22.31% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  30.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  76.92% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23%, 100% { opacity: 1; transform: translate(0px, 5px); }
}
@keyframes la-house-plus-puff-a {
  0% { opacity: 0; transform: translate(0px, 2px) scale(.4); animation-timing-function: steps(1, end); }
  41.54% { opacity: 1; transform: translate(0px, 2px) scale(.4); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  56.15% { opacity: 1; transform: translate(1px, -1.5px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.31% { opacity: 1; transform: translate(2.5px, -4px) scale(0); animation-timing-function: steps(1, end); }
  73.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-house-plus-puff-b {
  0% { opacity: 0; transform: translate(0px, 2px) scale(.4); animation-timing-function: steps(1, end); }
  53.08% { opacity: 1; transform: translate(0px, 2px) scale(.4); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  67.69% { opacity: 1; transform: translate(1px, -1.5px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.85% { opacity: 1; transform: translate(2.5px, -4px) scale(0); animation-timing-function: steps(1, end); }
  84.62%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-plus .la-house-plus__fx-night, .la-house-plus .la-house-plus__fx-lamp, .la-house-plus .la-house-plus__plus, .la-house-plus .la-house-plus__fx-chimney, .la-house-plus .la-house-plus__fx-puff-a, .la-house-plus .la-house-plus__fx-puff-b { animation: none !important; } }
`

export function HousePlusIcon({ size = 24, animate, className, ...props }: HousePlusIconProps) {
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
      className={`la-house-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-plus-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-plus-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9 13h13v9H9z" />
          <rect className="la-house-plus__fx-lamp" x="10.2" y="5.7" width="3.6" height="3.6" rx=".5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-house-plus-roof-${uid}`}>
          <path d="M14 0h8v9.1L14 2.3z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-house-plus-lit-${uid})`}>
        <g clipPath={`url(#la-house-plus-house-${uid})`}>
          <path className="la-house-plus__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g clipPath={`url(#la-house-plus-roof-${uid})`}>
        <path className="la-house-plus__fx-chimney" fill="currentColor" stroke="none" d="M16.2 2.6a.6.6 0 0 1 .6-.6h2.4a.6.6 0 0 1 .6.6v6.4h-3.6z" />
      </g>
      <circle className="la-house-plus__fx-puff-a" cx="18" cy="-.4" r="2" fill="currentColor" stroke="none" />
      <circle className="la-house-plus__fx-puff-b" cx="18" cy="-.4" r="1.8" fill="currentColor" stroke="none" />
      <path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35" />
      <path d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8" />
      <g className="la-house-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 15v6" />
      </g>
    </svg>
  )
}

export default HousePlusIcon
