import { type SVGProps } from 'react'

export interface EqualNotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two lengths compared: the slash pulls back out of the way, the top bar runs out long while the bottom one draws in short, plainly
// not equal, and the slash strikes through them to say so; then the bars even out again.
const css = `
.la-equal-not__fx-long { opacity: 0; }
.la-equal-not:hover .la-equal-not__short, .la-equal-not.la-on .la-equal-not__short { animation: la-equal-not-short 1.15s both; }
.la-equal-not:hover .la-equal-not__fx-long, .la-equal-not.la-on .la-equal-not__fx-long { animation: la-equal-not-long 1.15s both; }
.la-equal-not:hover .la-equal-not__slash, .la-equal-not.la-on .la-equal-not__slash { animation: la-equal-not-strike 1.15s both; }
.la-equal-not:hover .la-equal-not__all, .la-equal-not.la-on .la-equal-not__all { animation: la-equal-not-jolt 1.15s both; }
@keyframes la-equal-not-short {
  0%, 12% { stroke-dasharray: 1.05 1.05; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 68% { stroke-dasharray: .48 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 1.05 1.05; }
}
@keyframes la-equal-not-long {
  0%, 11.9% { opacity: 0; stroke-dasharray: .8 1.05; animation-timing-function: steps(1, start); }
  12% { opacity: 1; stroke-dasharray: .8 1.05; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 68% { opacity: 1; stroke-dasharray: 1.05 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; stroke-dasharray: .8 1.05; animation-timing-function: steps(1, start); }
  92.1%, 100% { opacity: 0; stroke-dasharray: .8 1.05; }
}
@keyframes la-equal-not-strike {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  17.1%, 44% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, start); }
  44.1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-equal-not-jolt {
  0%, 52% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-equal-not .la-equal-not__short, .la-equal-not .la-equal-not__fx-long, .la-equal-not .la-equal-not__slash, .la-equal-not .la-equal-not__all { animation: none !important; } }
`

export function EqualNotIcon({ size = 24, animate, className, ...props }: EqualNotIconProps) {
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
      className={`la-equal-not${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-equal-not__all">
        <line x1="5" x2="19" y1="9" y2="9" />
        <path className="la-equal-not__fx-long" pathLength={1} d="M5 9h16.5" />
        <line className="la-equal-not__short" pathLength={1} x1="5" x2="19" y1="15" y2="15" />
        <line className="la-equal-not__slash" pathLength={1} x1="19" x2="5" y1="5" y2="19" />
      </g>
    </svg>
  )
}

export default EqualNotIcon
