import { type SVGProps, useId } from 'react'

export interface IdCardPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wrong photo: the person ducks out of the picture and a cat pops up in their place, blinks, and ducks again before
// the owner is back; the name and number are rewritten each time.
const css = `
.la-id-card-playful__fx-cat, .la-id-card-playful__fx-cat-fur { opacity: 0; }
.la-id-card-playful:hover .la-id-card-playful__fx-cat-fur, .la-id-card-playful.la-on .la-id-card-playful__fx-cat-fur { opacity: 1; }
.la-id-card-playful:hover .la-id-card-playful__person, .la-id-card-playful.la-on .la-id-card-playful__person { animation: la-id-card-playful-person 1.3s both; }
.la-id-card-playful:hover .la-id-card-playful__fx-cat, .la-id-card-playful.la-on .la-id-card-playful__fx-cat { animation: la-id-card-playful-cat 1.3s both; }
.la-id-card-playful:hover .la-id-card-playful__eye, .la-id-card-playful.la-on .la-id-card-playful__eye { animation: la-id-card-playful-eye 1.3s both; }
.la-id-card-playful:hover .la-id-card-playful__name, .la-id-card-playful.la-on .la-id-card-playful__name { animation: la-id-card-playful-name 1.3s both; }
.la-id-card-playful:hover .la-id-card-playful__number, .la-id-card-playful.la-on .la-id-card-playful__number { animation: la-id-card-playful-number 1.3s both; }
@keyframes la-id-card-playful-person {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { transform: translateY(11.5px); }
  68% { transform: translateY(11.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { transform: none; }
  100% { transform: none; }
}
@keyframes la-id-card-playful-cat {
  0% { opacity: 0; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; }
  56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  67.1% { opacity: 0; transform: translateY(12.5px); }
  100% { opacity: 0; transform: translateY(12.5px); }
}
@keyframes la-id-card-playful-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  47% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-id-card-playful-name {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  8.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  56% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  63.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  82% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-id-card-playful-number {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  67.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card-playful .la-id-card-playful__person, .la-id-card-playful .la-id-card-playful__fx-cat, .la-id-card-playful .la-id-card-playful__eye, .la-id-card-playful .la-id-card-playful__name, .la-id-card-playful .la-id-card-playful__number { animation: none !important; } }
`

export function IdCardPlayfulIcon({ size = 24, animate, className, ...props }: IdCardPlayfulIconProps) {
  const id = `la-id-card-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-id-card-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-photo`}><rect x="3" y="5" width="18" height="14" /></clipPath>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-id-card-playful__eye" d="M7.4 11v1M10.6 11v1" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path className="la-id-card-playful__name" pathLength={1} d="M16 10h2" />
      <path className="la-id-card-playful__number" pathLength={1} d="M16 14h2" />
      <g clipPath={`url(#${id}-photo)`}>
        <g className="la-id-card-playful__person">
          <path d="M13 19a4 4 0 0 0-8 0" />
          <circle cx="9" cy="12" r="3" />
        </g>
        <g className="la-id-card-playful__fx-cat">
          <path className="la-id-card-playful__fx-cat-fur" mask={`url(#${id}-eyes)`} fill="currentColor" stroke="none" d="M4.9 7.6q0-1.2 1-.6L8 8.3a6 6 0 0 1 2 0l2.1-1.3q1-.6 1 .6V12.2a4.1 4.1 0 0 1-8.2 0zM4 20a5 5 0 0 1 10 0z" />
        </g>
      </g>
    </svg>
  )
}

export default IdCardPlayfulIcon
