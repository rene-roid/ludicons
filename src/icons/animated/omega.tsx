import { type SVGProps } from 'react'

export interface OmegaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Omega means "big O": it reels its two feet in and closes up at the bottom into an O, which swells up big,
// holds it, then shrinks back, opens and sets its feet down again.
const css = `
.la-omega__all { transform-box: view-box; transform-origin: 12px 12px; }
.la-omega__fx-close { opacity: 0; }
.la-omega:hover .la-omega__all, .la-omega.la-on .la-omega__all { animation: la-omega-big 1.05s both; }
.la-omega:hover .la-omega__ring, .la-omega.la-on .la-omega__ring { animation: la-omega-reel 1.05s both; }
.la-omega:hover .la-omega__fx-close, .la-omega.la-on .la-omega__fx-close { animation: la-omega-close 1.05s both; }
@keyframes la-omega-big {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 54% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-omega-reel {
  0% { stroke-dasharray: 1.005 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  30%, 56% { stroke-dasharray: .773 2; stroke-dashoffset: -.1135; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 99.9% { stroke-dasharray: 1.005 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-omega-close {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, start); }
  .1% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  30%, 56% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, start); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@media (prefers-reduced-motion: reduce) { .la-omega .la-omega__all, .la-omega .la-omega__ring, .la-omega .la-omega__fx-close { animation: none !important; } }
`

export function OmegaIcon({ size = 24, animate, className, ...props }: OmegaIconProps) {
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
      className={`la-omega${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-omega__all">
        <path className="la-omega__ring" pathLength={1} d="M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21" />
        <path className="la-omega__fx-close" pathLength={1} d="M7.753 18.781A8 8 0 0 0 12 20" />
        <path className="la-omega__fx-close" pathLength={1} d="M16.247 18.781A8 8 0 0 1 12 20" />
      </g>
    </svg>
  )
}

export default OmegaIcon
