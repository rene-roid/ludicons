import type { SVGProps } from 'react'

export interface CaseUpperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changing case: A and then B are pressed down into lowercase, sit there as ab, then crouch and shoot back up one
// after the other into capitals.
const css = `
.la-case-upper__first, .la-case-upper__fx-first { transform-box: view-box; transform-origin: 6.5px 16px; }
.la-case-upper__fx-first { opacity: 0; }
.la-case-upper:hover .la-case-upper__first, .la-case-upper.la-on .la-case-upper__first { animation: la-case-upper-first 1s both; }
.la-case-upper:hover .la-case-upper__fx-first, .la-case-upper.la-on .la-case-upper__fx-first { animation: la-case-upper-fx-first 1s both; }
.la-case-upper__second, .la-case-upper__fx-second { transform-box: view-box; transform-origin: 17.5px 16px; }
.la-case-upper__fx-second { opacity: 0; }
.la-case-upper:hover .la-case-upper__second, .la-case-upper.la-on .la-case-upper__second { animation: la-case-upper-second 1s both; }
.la-case-upper:hover .la-case-upper__fx-second, .la-case-upper.la-on .la-case-upper__fx-second { animation: la-case-upper-fx-second 1s both; }
@keyframes la-case-upper-first {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: scale(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  19.01%, 61% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  61.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-upper-fx-first {
  0%, 19% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  19.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  23% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 49% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  56% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  61.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-case-upper-second {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  20% { opacity: 1; transform: scale(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  28.01%, 70% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  70.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-upper-fx-second {
  0%, 28% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  28.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  32% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 58% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  65% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  70.01%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-case-upper .la-case-upper__first, .la-case-upper .la-case-upper__fx-first, .la-case-upper .la-case-upper__second, .la-case-upper .la-case-upper__fx-second { animation: none !important; } }
`

export function CaseUpperIcon({ size = 24, animate, className, ...props }: CaseUpperIconProps) {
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
      className={`la-case-upper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-case-upper__first">
        <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </g>
      <g className="la-case-upper__fx-first">
        <path className="la-case-upper__fx-first-stroke" d="M10 9v7" />
        <circle className="la-case-upper__fx-first-stroke" cx="6.5" cy="12.5" r="3.5" />
      </g>
      <g className="la-case-upper__second">
        <path d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5" />
      </g>
      <g className="la-case-upper__fx-second">
        <path className="la-case-upper__fx-second-stroke" d="M14 6v10" />
        <circle className="la-case-upper__fx-second-stroke" cx="17.5" cy="12.5" r="3.5" />
      </g>
    </svg>
  )
}

export default CaseUpperIcon
