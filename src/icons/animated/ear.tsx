import type { SVGProps } from 'react'

export interface EarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hearing something: a sound wave flies in through the open side of the ear, the ear perks up at it, and the sound runs
// on up the inner curl.
const css = `
.la-ear .la-ear__perk { transform-box: view-box; transform-origin: 9.5px 22px; }
.la-ear .la-ear__fx-wave { opacity: 0; }
.la-ear:hover .la-ear__perk, .la-ear.la-on .la-ear__perk { animation: la-ear-perk 1.15s both; }
.la-ear:hover .la-ear__fx-wave, .la-ear.la-on .la-ear__fx-wave { animation: la-ear-wave 1.15s both; }
.la-ear:hover .la-ear__curl, .la-ear.la-on .la-ear__curl { animation: la-ear-curl 1.15s both; }
@keyframes la-ear-wave {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, .2, .8, .8); }
  25% { opacity: 1; transform: translateX(4.8px); animation-timing-function: steps(1, end); }
  26%, 100% { opacity: 0; transform: translateX(4.8px); }
}
@keyframes la-ear-perk {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 58% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-ear-curl {
  0%, 25% { stroke-dasharray: 1.05 .45; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  66%, 100% { stroke-dasharray: 1.05 .45; stroke-dashoffset: 1.5; }
}
@media (prefers-reduced-motion: reduce) { .la-ear .la-ear__perk, .la-ear .la-ear__fx-wave, .la-ear .la-ear__curl { animation: none !important; } }
`

export function EarIcon({ size = 24, animate, className, ...props }: EarIconProps) {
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
      className={`la-ear${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ear__perk">
        <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
        <path className="la-ear__curl" pathLength={1} d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
      </g>
      <path className="la-ear__fx-wave" d="M1.8 11.2a4.2 4.2 0 0 1 0 4.4" />
    </svg>
  )
}

export default EarIcon
