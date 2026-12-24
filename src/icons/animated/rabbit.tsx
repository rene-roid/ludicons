import type { SVGProps } from 'react'

export interface RabbitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All ears: they fold back while it shuts its eye, then prick up again one after the other as its tail gives a bob.
// The front ear is part of the body's line, so it turns as a copy of its own.
const css = `
.la-rabbit .la-rabbit__fx-parts { opacity: 0; }
.la-rabbit .la-rabbit__ear { transform-box: view-box; transform-origin: 14.5px 8.5px; }
.la-rabbit .la-rabbit__ear-far { transform-box: view-box; transform-origin: 18px 8px; }
.la-rabbit .la-rabbit__eye { transform-box: view-box; transform-origin: 18px 12px; }
.la-rabbit .la-rabbit__tail { transform-box: view-box; transform-origin: 7px 14.5px; }
.la-rabbit:hover .la-rabbit__joined, .la-rabbit.la-on .la-rabbit__joined { animation: la-rabbit-joined 0.88s both; }
.la-rabbit:hover .la-rabbit__fx-parts, .la-rabbit.la-on .la-rabbit__fx-parts { animation: la-rabbit-fx-parts 0.88s both; }
.la-rabbit:hover .la-rabbit__ear, .la-rabbit.la-on .la-rabbit__ear { animation: la-rabbit-ear 0.88s both; }
.la-rabbit:hover .la-rabbit__ear-far, .la-rabbit.la-on .la-rabbit__ear-far { animation: la-rabbit-ear-far 0.88s both; }
.la-rabbit:hover .la-rabbit__eye, .la-rabbit.la-on .la-rabbit__eye { animation: la-rabbit-eye 0.88s both; }
.la-rabbit:hover .la-rabbit__tail, .la-rabbit.la-on .la-rabbit__tail { animation: la-rabbit-tail 0.88s both; }
@keyframes la-rabbit-joined {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.86%, 100% { opacity: 1; }
}
@keyframes la-rabbit-fx-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.86%, 100% { opacity: 0; }
}
@keyframes la-rabbit-ear {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.14%, 43.18% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  63.64% { transform: rotate(5.28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-rabbit-ear-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.82%, 48.86% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  69.32% { transform: rotate(4.84deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-rabbit-eye {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27%, 44.32% { transform: scale(1.35, .12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.41%, 100% { transform: none; }
}
@keyframes la-rabbit-tail {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.45% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  59.09% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rabbit .la-rabbit__joined, .la-rabbit .la-rabbit__fx-parts, .la-rabbit .la-rabbit__ear, .la-rabbit .la-rabbit__ear-far, .la-rabbit .la-rabbit__eye, .la-rabbit .la-rabbit__tail { animation: none !important; } }
`

export function RabbitIcon({ size = 24, animate, className, ...props }: RabbitIconProps) {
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
      className={`la-rabbit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-rabbit__joined" d="M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3" />
      <g className="la-rabbit__fx-parts">
        <path className="la-rabbit__fx-parts-s" d="M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2M15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3" />
        <path className="la-rabbit__fx-parts-s la-rabbit__ear" d="M13.2 10 9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7" />
      </g>
      <path d="M13 16a3 3 0 0 1 2.24 5" />
      <path className="la-rabbit__eye" d="M18 12h.01" />
      <path className="la-rabbit__ear-far" d="M20 8.54V4a2 2 0 1 0-4 0v3" />
      <path className="la-rabbit__tail" d="M7.612 12.524a3 3 0 1 0-1.6 4.3" />
    </svg>
  )
}

export default RabbitIcon
