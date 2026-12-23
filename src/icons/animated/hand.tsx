import type { SVGProps } from 'react'

export interface HandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hello: the hand waves from the wrist, two broad swings out to the side and back, then stands up straight again.
const css = `
.la-hand .la-hand__hand { transform-box: view-box; transform-origin: 11px 21px; }
.la-hand:hover .la-hand__hand, .la-hand.la-on .la-hand__hand { animation: la-hand-wave 1.1s both; }
@keyframes la-hand-wave {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateX(2px) rotate(-22deg); animation-timing-function: ease-in-out; }
  39% { transform: translateX(-1.8px) rotate(9deg); animation-timing-function: ease-in-out; }
  58% { transform: translateX(2px) rotate(-22deg); animation-timing-function: ease-in-out; }
  77% { transform: translateX(-1.4px) rotate(7deg); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand .la-hand__hand { animation: none !important; } }
`

export function HandIcon({ size = 24, animate, className, ...props }: HandIconProps) {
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
      className={`la-hand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand__hand">
        <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
        <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </g>
    </svg>
  )
}

export default HandIcon
