import type { SVGProps } from 'react'

export interface AnvilIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-anvil { overflow: visible; }
.la-anvil__fx-hammer, .la-anvil__fx-spark-l, .la-anvil__fx-spark-r { opacity: 0; }
.la-anvil__fx-hammer { transform-box: view-box; transform-origin: 24px .1px; }
.la-anvil:hover .la-anvil__fx-hammer, .la-anvil.la-on .la-anvil__fx-hammer { animation: la-anvil-swing 1.1s both; }
.la-anvil:hover .la-anvil__top, .la-anvil.la-on .la-anvil__top { animation: la-anvil-ring 1.1s ease-out both; }
.la-anvil:hover .la-anvil__base, .la-anvil.la-on .la-anvil__base { animation: la-anvil-thud 1.1s ease-out both; }
.la-anvil:hover .la-anvil__fx-spark-l, .la-anvil.la-on .la-anvil__fx-spark-l { animation: la-anvil-spark 1.1s ease-out both; }
.la-anvil:hover .la-anvil__fx-spark-r, .la-anvil.la-on .la-anvil__fx-spark-r { animation: la-anvil-spark 1.1s ease-out both; }
@keyframes la-anvil-swing {
  0% { opacity: 0; transform: rotate(24deg); }
  10% { opacity: 1; transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  28% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  40% { opacity: 1; transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  56% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  72% { opacity: 1; transform: rotate(19deg); }
  86%, 100% { opacity: 0; transform: rotate(24deg); }
}
@keyframes la-anvil-ring {
  0%, 27%, 55%, 100% { transform: none; }
  30%, 58% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 72% { transform: none; }
}
@keyframes la-anvil-thud {
  0%, 27%, 38%, 55%, 66%, 100% { transform: none; }
  30%, 58% { transform: translateY(.4px); }
}
@keyframes la-anvil-spark {
  0%, 27%, 55% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  30%, 58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  42%, 70%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-anvil .la-anvil__top, .la-anvil .la-anvil__base, .la-anvil .la-anvil__fx-hammer, .la-anvil .la-anvil__fx-spark-l, .la-anvil .la-anvil__fx-spark-r { animation: none !important; } }
`

export function AnvilIcon({ size = 24, animate, className, ...props }: AnvilIconProps) {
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
      className={`la-anvil${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-anvil__top">
        <path d="M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4" />
        <path d="M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z" />
      </g>
      <path d="M9 12v5" />
      <path d="M15 12v5" />
      <path className="la-anvil__base" d="M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1" />
      {/* hammer + sparks: only exist while animating */}
      <g className="la-anvil__fx-hammer">
        <rect className="la-anvil__fx-hammer-head" x="12.6" y="-2.6" width="4" height="5.4" rx="1" />
        <path className="la-anvil__fx-hammer-handle" d="M16.6 .1h7.4" />
      </g>
      <path className="la-anvil__fx-spark-l" pathLength={1} strokeWidth={1.5} d="M11.6 2.4 9.6 .8" />
      <path className="la-anvil__fx-spark-r" pathLength={1} strokeWidth={1.5} d="M18 3.2l2.2-.6" />
    </svg>
  )
}

export default AnvilIcon
