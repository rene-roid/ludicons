import { type SVGProps, useId } from 'react'

export interface HousePlusCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The plus is the glazing bars of a window: night comes down over the house until it is one dark shape, then the
// light goes on behind the window, one pane after another round the plus, and the window shines with the plus as its
// cross; the light goes out and day breaks from the ground up, as in house.
const css = `
.la-house-plus-center .la-house-plus-center__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house-plus-center .la-house-plus-center__fx-pane-a { opacity: 0; }
.la-house-plus-center .la-house-plus-center__fx-pane-b { opacity: 0; }
.la-house-plus-center .la-house-plus-center__fx-pane-c { opacity: 0; }
.la-house-plus-center .la-house-plus-center__fx-pane-d { opacity: 0; }
.la-house-plus-center:hover .la-house-plus-center__fx-night, .la-house-plus-center.la-on .la-house-plus-center__fx-night { animation: la-house-plus-center-night 1.25s both; }
.la-house-plus-center:hover .la-house-plus-center__fx-pane-a, .la-house-plus-center.la-on .la-house-plus-center__fx-pane-a { animation: la-house-plus-center-pane-a-show 1.25s both; }
.la-house-plus-center:hover .la-house-plus-center__fx-pane-b, .la-house-plus-center.la-on .la-house-plus-center__fx-pane-b { animation: la-house-plus-center-pane-b-show 1.25s both; }
.la-house-plus-center:hover .la-house-plus-center__fx-pane-c, .la-house-plus-center.la-on .la-house-plus-center__fx-pane-c { animation: la-house-plus-center-pane-c-show 1.25s both; }
.la-house-plus-center:hover .la-house-plus-center__fx-pane-d, .la-house-plus-center.la-on .la-house-plus-center__fx-pane-d { animation: la-house-plus-center-pane-d-show 1.25s both; }
@keyframes la-house-plus-center-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.6% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.6% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  72% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-plus-center-pane-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-house-plus-center-pane-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-house-plus-center-pane-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@keyframes la-house-plus-center-pane-d-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.6% { opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house-plus-center .la-house-plus-center__fx-night, .la-house-plus-center .la-house-plus-center__fx-pane-a, .la-house-plus-center .la-house-plus-center__fx-pane-b, .la-house-plus-center .la-house-plus-center__fx-pane-c, .la-house-plus-center .la-house-plus-center__fx-pane-d { animation: none !important; } }
`

export function HousePlusCenterIcon({ size = 24, animate, className, ...props }: HousePlusCenterIconProps) {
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
      className={`la-house-plus-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-plus-center-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-plus-center-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-house-plus-center__fx-pane-a" fill="#000" stroke="none" d="M7.4 9a.6.6 0 0 1 .6-.6h3V12H7.4z" />
          <path className="la-house-plus-center__fx-pane-b" fill="#000" stroke="none" d="M13 8.4h3a.6.6 0 0 1 .6.6v3H13z" />
          <path className="la-house-plus-center__fx-pane-c" fill="#000" stroke="none" d="M13 14h3.6v3a.6.6 0 0 1-.6.6h-3z" />
          <path className="la-house-plus-center__fx-pane-d" fill="#000" stroke="none" d="M7.4 14H11v3.6H8a.6.6 0 0 1-.6-.6z" />
        </mask>
      </defs>
      <g mask={`url(#la-house-plus-center-lit-${uid})`}>
        <g clipPath={`url(#la-house-plus-center-house-${uid})`}>
          <path className="la-house-plus-center__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M12 10v6" />
      <path d="M9 13h6" />
    </svg>
  )
}

export default HousePlusCenterIcon
