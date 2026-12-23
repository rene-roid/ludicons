import type { SVGProps } from 'react'

export interface SquareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back up into its top-left end and the square heals whole behind it, each gap closing the
// moment the slash's tip has left it; the whole square holds a beat, then the slash strikes back down across it, each cut
// opens as the tip reaches it, and the blow knocks the square 1px along the slash, so the cuts stay in line with it.
const css = `
.la-square-off .la-square-off__fx-gap-tl, .la-square-off .la-square-off__fx-gap-br { opacity: 0; }
.la-square-off:hover .la-square-off__slash, .la-square-off.la-on .la-square-off__slash { animation: la-square-off-slash 1s both; }
.la-square-off:hover .la-square-off__fx-gap-br, .la-square-off.la-on .la-square-off__fx-gap-br { animation: la-square-off-heal-br 1s steps(1, end) both; }
.la-square-off:hover .la-square-off__fx-gap-tl, .la-square-off.la-on .la-square-off__fx-gap-tl { animation: la-square-off-heal-tl 1s steps(1, end) both; }
.la-square-off:hover .la-square-off__square, .la-square-off.la-on .la-square-off__square { animation: la-square-off-knock 1s both; }
@keyframes la-square-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-off-heal-br {
  0% { opacity: 0; }
  10% { opacity: 1; }
  61%, 100% { opacity: 0; }
}
@keyframes la-square-off-heal-tl {
  0% { opacity: 0; }
  19% { opacity: 1; }
  54%, 100% { opacity: 0; }
}
@keyframes la-square-off-knock {
  0%, 61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 70% { transform: translate(1px, 1px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-off .la-square-off__slash, .la-square-off .la-square-off__fx-gap-br, .la-square-off .la-square-off__fx-gap-tl, .la-square-off .la-square-off__square { animation: none !important; } }
`

export function SquareOffIcon({ size = 24, animate, className, ...props }: SquareOffIconProps) {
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
      className={`la-square-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-off__square">
        <path d="M20.4 20.4a2 2 0 0 1-1.4.6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" />
        <path d="M21 15.3V5a2 2 0 0 0-2-2H8.7" />
        {/* the rest of the square, shown only while the slash is away */}
        <path className="la-square-off__fx-gap-tl" d="M3.59 3.59A2 2 0 0 1 5 3H8.7" />
        <path className="la-square-off__fx-gap-br" d="M21 15.3V19a2 2 0 0 1-.6 1.4" />
      </g>
      <path className="la-square-off__slash" pathLength={1} d="M22 22 2 2" />
    </svg>
  )
}

export default SquareOffIcon
