import type { SVGProps } from 'react'

export interface CaseLowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changing case: a and then b crouch and shoot up into capitals, stand there as AB, and are pressed back down one
// after the other into lowercase.
const css = `
.la-case-lower__first, .la-case-lower__fx-first { transform-box: view-box; transform-origin: 6.5px 16px; }
.la-case-lower__fx-first { opacity: 0; }
.la-case-lower:hover .la-case-lower__first, .la-case-lower.la-on .la-case-lower__first { animation: la-case-lower-first 1s both; }
.la-case-lower:hover .la-case-lower__fx-first, .la-case-lower.la-on .la-case-lower__fx-first { animation: la-case-lower-fx-first 1s both; }
.la-case-lower__second, .la-case-lower__fx-second { transform-box: view-box; transform-origin: 17.5px 16px; }
.la-case-lower__fx-second { opacity: 0; }
.la-case-lower:hover .la-case-lower__second, .la-case-lower.la-on .la-case-lower__second { animation: la-case-lower-second 1s both; }
.la-case-lower:hover .la-case-lower__fx-second, .la-case-lower.la-on .la-case-lower__fx-second { animation: la-case-lower-fx-second 1s both; }
@keyframes la-case-lower-first {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  19.01%, 61% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  61.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  65% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-lower-fx-first {
  0%, 19% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  19.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 49% { opacity: 1; transform: scale(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  61.01%, 100% { opacity: 0; transform: scale(.86, .72); }
}
@keyframes la-case-lower-second {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  20% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  28.01%, 70% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  70.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  74% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-lower-fx-second {
  0%, 28% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  28.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 58% { opacity: 1; transform: scale(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  70.01%, 100% { opacity: 0; transform: scale(.86, .72); }
}
@media (prefers-reduced-motion: reduce) { .la-case-lower .la-case-lower__first, .la-case-lower .la-case-lower__fx-first, .la-case-lower .la-case-lower__second, .la-case-lower .la-case-lower__fx-second { animation: none !important; } }
`

export function CaseLowerIcon({ size = 24, animate, className, ...props }: CaseLowerIconProps) {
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
      className={`la-case-lower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-case-lower__first">
        <path d="M10 9v7" />
        <circle cx="6.5" cy="12.5" r="3.5" />
      </g>
      <g className="la-case-lower__fx-first">
        <path className="la-case-lower__fx-first-stroke" d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path className="la-case-lower__fx-first-stroke" d="M3.304 13h6.392" />
      </g>
      <g className="la-case-lower__second">
        <path d="M14 6v10" />
        <circle cx="17.5" cy="12.5" r="3.5" />
      </g>
      <g className="la-case-lower__fx-second">
        <path className="la-case-lower__fx-second-stroke" d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5" />
      </g>
    </svg>
  )
}

export default CaseLowerIcon
