import type { SVGProps } from 'react'

export interface BeachBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped: a hand smacks the light ball from the top-left, so it dents flat along the blow and is shoved a
// little, its band is sent spinning half a turn in one
// decelerating sweep, and the soft vinyl jiggles back and forth before it settles round.
const css = `
.la-beach-ball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-beach-ball__band { transform-box: view-box; transform-origin: 12px 12px; }
.la-beach-ball:hover .la-beach-ball__ball, .la-beach-ball.la-on .la-beach-ball__ball { animation: la-beach-ball-slap 1.05s both; }
.la-beach-ball:hover .la-beach-ball__band, .la-beach-ball.la-on .la-beach-ball__band { animation: la-beach-ball-whirl 1.05s both; }
@keyframes la-beach-ball-slap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(-.6px, -.6px) rotate(45deg) scale(1.03, 0.98) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translate(.9px, .9px) rotate(45deg) scale(0.74, 1.05) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: translate(-.2px, -.2px) rotate(45deg) scale(1.09, 0.93) rotate(-45deg); animation-timing-function: ease-in-out; }
  44% { transform: rotate(45deg) scale(0.94, 1.05) rotate(-45deg); animation-timing-function: ease-in-out; }
  56% { transform: rotate(45deg) scale(1.04, 0.97) rotate(-45deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(45deg) scale(0.98, 1.015) rotate(-45deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(45deg) scale(1.01, 0.995) rotate(-45deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-beach-ball-whirl {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  86% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  87%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-beach-ball .la-beach-ball__ball, .la-beach-ball .la-beach-ball__band { animation: none !important; } }
`

export function BeachBallIcon({ size = 24, animate, className, ...props }: BeachBallIconProps) {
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
      className={`la-beach-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beach-ball__ball">
        <circle cx="12" cy="12" r="10" />
        <path className="la-beach-ball__band" d="M19.07 4.93A10 4 135 0 0 4.93 19.07 10 4 135 0 0 19.07 4.93" />
      </g>
    </svg>
  )
}

export default BeachBallIcon
