import type { SVGProps } from 'react'

export interface CircleOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back up into its top-left end and the ring heals whole behind it, each gap closing the
// moment the slash's tip has left it; the whole ring holds a beat, then the slash swipes back down across it,
// accelerating, and each cut opens again the moment the tip reaches it. The gaps are filled by arcs of the same circle,
// shown with steps() at the times the eased tip passes the slash's crossings (t .146 and .854 along the slash).
const css = `
.la-circle-off .la-circle-off__fx-gap-tl, .la-circle-off .la-circle-off__fx-gap-br { opacity: 0; }
.la-circle-off:hover .la-circle-off__slash, .la-circle-off.la-on .la-circle-off__slash { animation: la-circle-off-slash 1s both; }
.la-circle-off:hover .la-circle-off__fx-gap-br, .la-circle-off.la-on .la-circle-off__fx-gap-br { animation: la-circle-off-heal-br 1s steps(1, end) both; }
.la-circle-off:hover .la-circle-off__fx-gap-tl, .la-circle-off.la-on .la-circle-off__fx-gap-tl { animation: la-circle-off-heal-tl 1s steps(1, end) both; }
@keyframes la-circle-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-off-heal-br {
  0% { opacity: 0; }
  10% { opacity: 1; }
  63.2%, 100% { opacity: 0; }
}
@keyframes la-circle-off-heal-tl {
  0% { opacity: 0; }
  19% { opacity: 1; }
  57.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-off .la-circle-off__slash, .la-circle-off .la-circle-off__fx-gap-br, .la-circle-off .la-circle-off__fx-gap-tl { animation: none !important; } }
`

export function CircleOffIcon({ size = 24, animate, className, ...props }: CircleOffIconProps) {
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
      className={`la-circle-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
      <path d="M19.08 19.08A10 10 0 1 1 4.92 4.92" />
      {/* the rest of the ring, shown only while the slash is away */}
      <path className="la-circle-off__fx-gap-tl" d="M4.92 4.92A10 10 0 0 1 8.35 2.69" />
      <path className="la-circle-off__fx-gap-br" d="M21.3 15.65A10 10 0 0 1 19.08 19.08" />
      <path className="la-circle-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleOffIcon
