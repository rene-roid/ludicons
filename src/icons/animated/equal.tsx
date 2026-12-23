import type { SVGProps } from 'react'

export interface EqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made equal: the top bar runs out long while the bottom one draws in short, plainly not the same; then the piece
// that is too much breaks off the long one, tumbles down onto the end of the short one and fits: two equal bars,
// which take the landing.
const css = `
.la-equal .la-equal__fx-bit { opacity: 0; }
.la-equal .la-equal__fx-bit { transform-box: view-box; transform-origin: 17.05px 9px; }
.la-equal:hover .la-equal__all, .la-equal.la-on .la-equal__all { animation: la-equal-land 1.1s both; }
.la-equal:hover .la-equal__bottom, .la-equal.la-on .la-equal__bottom { animation: la-equal-short 1.1s both; }
.la-equal:hover .la-equal__fx-bit, .la-equal.la-on .la-equal__fx-bit { animation: la-equal-bit 1.1s both; }
@keyframes la-equal-land {
  0%, 60% { transform: none; animation-timing-function: ease-out; }
  65%, 68% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-equal-short {
  0%, 3% { stroke-dasharray: 15 20; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 60% { stroke-dasharray: 10.1 20; animation-timing-function: steps(1, end); }
  60.1%, 100% { stroke-dasharray: 15 20; }
}
@keyframes la-equal-bit {
  0%, 3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 38% { opacity: 1; transform: translate(3.9px, 0) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .9, .8); }
  50% { opacity: 1; transform: translate(4px, 3.2px) rotate(80deg); animation-timing-function: cubic-bezier(.2, .3, .8, .8); }
  60% { opacity: 1; transform: translate(0, 6px) rotate(180deg); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-equal .la-equal__all, .la-equal .la-equal__bottom, .la-equal .la-equal__fx-bit { animation: none !important; } }
`

export function EqualIcon({ size = 24, animate, className, ...props }: EqualIconProps) {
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
      className={`la-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-equal__all">
        <line x1="5" x2="19" y1="9" y2="9" />
        <line className="la-equal__bottom" x1="5" x2="19" y1="15" y2="15" />
        <path className="la-equal__fx-bit" d="M15.1 9H19" />
      </g>
    </svg>
  )
}

export default EqualIcon
