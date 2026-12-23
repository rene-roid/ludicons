import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RefrigeratorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Midnight snack: the door swings wide open on its left-hand hinges and there is food on every shelf, a wedge of
// cheese, an egg, a bottle and an apple; then the door slams shut and knocks the fridge aside.
const css = `
.la-refrigerator .la-refrigerator__fx-food, .la-refrigerator .la-refrigerator__fx-edge, .la-refrigerator .la-refrigerator__fx-door { opacity: 0; }
.la-refrigerator .la-refrigerator__fx-door { transform-box: view-box; transform-origin: 5px 12px; }
.la-refrigerator:hover .la-refrigerator__all, .la-refrigerator.la-on .la-refrigerator__all { animation: la-refrigerator-all 1.25s both; }
.la-refrigerator:hover .la-refrigerator__handle, .la-refrigerator.la-on .la-refrigerator__handle { animation: la-refrigerator-handle 1.25s both; }
.la-refrigerator:hover .la-refrigerator__fx-edge, .la-refrigerator.la-on .la-refrigerator__fx-edge { animation: la-refrigerator-edge 1.25s both; }
.la-refrigerator:hover .la-refrigerator__inside, .la-refrigerator.la-on .la-refrigerator__inside { animation: la-refrigerator-inside 1.25s both; }
.la-refrigerator:hover .la-refrigerator__fx-door, .la-refrigerator.la-on .la-refrigerator__fx-door { animation: la-refrigerator-door 1.25s both; }
.la-refrigerator:hover .la-refrigerator__fx-food, .la-refrigerator.la-on .la-refrigerator__fx-food { animation: la-refrigerator-shown 1.25s both; }
@keyframes la-refrigerator-all {
  0% { transform: none; }
  79% { transform: none; animation-timing-function: steps(1, end); }
  80% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: none; }
  100% { transform: none; }
}
@keyframes la-refrigerator-handle {
  0% { opacity: 1; transform: none; }
  7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { opacity: 1; transform: translateX(-9.2px); animation-timing-function: steps(1, end); }
  26.1% { opacity: 0; transform: translateX(-9.2px); animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: translateX(-9.2px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  79% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-refrigerator-edge {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { opacity: 1; transform: translateX(-13.6px); }
  64% { opacity: 1; transform: translateX(-13.6px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  79% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-refrigerator-inside {
  0% { transform: none; }
  7% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { transform: translateX(-14px); }
  64% { transform: translateX(-14px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  79% { transform: none; }
  100% { transform: none; }
}
@keyframes la-refrigerator-door {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; }
  60% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  66.5% { opacity: 1; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  66.6% { opacity: 0; transform: scaleX(0); }
  100% { opacity: 0; transform: scaleX(0); }
}
@keyframes la-refrigerator-shown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refrigerator .la-refrigerator__all, .la-refrigerator .la-refrigerator__handle, .la-refrigerator .la-refrigerator__fx-edge, .la-refrigerator .la-refrigerator__inside, .la-refrigerator .la-refrigerator__fx-door, .la-refrigerator .la-refrigerator__fx-food { animation: none !important; } }
`

export function RefrigeratorIcon({ size = 24, animate, className, ...props }: RefrigeratorIconProps) {
  const id = `la-refrigerator-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-refrigerator${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}><path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" /></clipPath>
        <clipPath id={`${id}-open`}><rect className="la-refrigerator__inside" x="19" y="0" width="16" height="24" /></clipPath>
      </defs>
      <g className="la-refrigerator__all">
        <g clipPath={`url(#${id}-body)`}>
          <g clipPath={`url(#${id}-open)`}>
            <path className="la-refrigerator__fx-food" fill="currentColor" stroke="none" d="M7.4 9.4V7.6L12.4 5v4.4z" />
            <path className="la-refrigerator__fx-food" fill="currentColor" stroke="none" d="M13.9 9.4c-.4-2.2.4-4.6 1.6-4.6s2 2.4 1.6 4.6z" />
            <path className="la-refrigerator__fx-food" fill="currentColor" stroke="none" d="M7.4 21.4v-5.6l1-2v-1.3h2.8v1.3l1 2v5.6z" />
            <path className="la-refrigerator__fx-food" fill="currentColor" stroke="none" d="M15.2 17.3c1-.7 2.4-.1 2.4 1.7 0 1.5-.8 2.4-1.6 2.400h-1.600c-.8 0-1.6-.9-1.6-2.4 0-1.8 1.4-2.4 2.4-1.700z" />
            <path className="la-refrigerator__fx-food" strokeWidth={1.2} d="M15.3 16.700q0-1 .9-1.5" />
          </g>
          <path className="la-refrigerator__fx-edge" d="M19 1v22" />
        </g>
        <path className="la-refrigerator__fx-door" fill="currentColor" stroke="none" d="M4.6 3.6 1.9 1.5a.7.7 0 0 0-1.1.6v20.600a.7.7 0 0 0 1 .600l2.8-1.400z" />
        <path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
        <path d="M5 10h14" />
        <path className="la-refrigerator__handle" d="M15 7v6" />
      </g>
    </svg>
  )
}

export default RefrigeratorIcon
