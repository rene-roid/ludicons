import { type SVGProps, useId } from 'react'

export interface SyringeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A shot: the plunger goes in, is drawn back and the barrel fills with ink behind it; one steady push empties it
// again through the needle, and the plunger eases back to its rest.
const css = `
.la-syringe { overflow: visible; }
.la-syringe__fx-dose, .la-syringe__fx-rod { opacity: 0; }
.la-syringe:hover .la-syringe__plunger, .la-syringe.la-on .la-syringe__plunger { animation: la-syringe-plunger 1.1s both; }
.la-syringe:hover .la-syringe__fx-dose, .la-syringe.la-on .la-syringe__fx-dose { animation: la-syringe-dose 1.1s both; }
.la-syringe:hover .la-syringe__fx-rod, .la-syringe.la-on .la-syringe__fx-rod { animation: la-syringe-rod 1.1s both; }
@keyframes la-syringe-plunger {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9%, 13% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 47% { transform: translate(2.4px, -2.4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  74%, 78% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-syringe-dose {
  0% { opacity: 0; transform: translate(-9px, 9px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(-9px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 47% { opacity: 1; transform: translate(2.4px, -2.4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  76% { opacity: 1; transform: translate(-9px, 9px); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-9px, 9px); }
}
@keyframes la-syringe-rod {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.67%, 47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-syringe .la-syringe__plunger, .la-syringe .la-syringe__fx-dose, .la-syringe .la-syringe__fx-rod { animation: none !important; } }
`

export function SyringeIcon({ size = 24, animate, className, ...props }: SyringeIconProps) {
  const id = `la-syringe-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-syringe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-barrel`}><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5z" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-barrel)`}>
        <path className="la-syringe__fx-dose" fill="currentColor" stroke="none" d="M7 9 15 17V34H-10V9z" />
      </g>
      <g className="la-syringe__plunger">
        <path d="m18 2 4 4" />
        <path d="m17 7 3-3" />
        <path className="la-syringe__fx-rod" pathLength={1} d="m11 13 6-6" />
        <path d="m9 11 4 4" />
      </g>
      <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
      <path d="m5 19-3 3" />
      <path d="m14 4 6 6" />
    </svg>
  )
}

export default SyringeIcon
