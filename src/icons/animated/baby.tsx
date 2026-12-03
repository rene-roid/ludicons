import type { SVGProps } from 'react'

export interface BabyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bounced on a knee: the baby crouches, is bounced up twice, squashing on each landing, squeezes its
// eyes shut with glee and grins wide, then rocks side to side giggling until it calms down.
const css = `
.la-baby .la-baby__head { transform-box: view-box; transform-origin: 12px 21px; }
.la-baby .la-baby__eye, .la-baby .la-baby__mouth { transform-box: fill-box; transform-origin: center; }
.la-baby:hover .la-baby__head, .la-baby.la-on .la-baby__head { animation: la-baby-bounce 1.1s both; }
.la-baby:hover .la-baby__eye, .la-baby.la-on .la-baby__eye { animation: la-baby-squint 1.1s both; }
.la-baby:hover .la-baby__mouth, .la-baby.la-on .la-baby__mouth { animation: la-baby-grin 1.1s both; }
@keyframes la-baby-bounce {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: scale(1.04, .93); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: translateY(-1.6px) scale(.97, 1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: scale(1.06, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-1.1px) scale(.98, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: scale(1.04, .94); animation-timing-function: ease-in-out; }
  57% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  67% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  87% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@keyframes la-baby-squint {
  0%, 12% { transform: none; animation-timing-function: ease-out; }
  20%, 70% { transform: scale(1.3, .3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-baby-grin {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 70% { transform: scale(1.35, 1.6); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baby .la-baby__head, .la-baby .la-baby__eye, .la-baby .la-baby__mouth { animation: none !important; } }
`

export function BabyIcon({ size = 24, animate, className, ...props }: BabyIconProps) {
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
      className={`la-baby${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-baby__head">
        <path className="la-baby__mouth" d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
        <path className="la-baby__eye" d="M15 12h.01" />
        <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
        <path className="la-baby__eye" d="M9 12h.01" />
      </g>
    </svg>
  )
}

export default BabyIcon
