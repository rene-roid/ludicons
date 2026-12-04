import type { SVGProps } from 'react'

export interface BellOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls back and the cuts in the bell heal, the bell is yanked and swings like bell; then
// the slash slices back down just as it passes upright and it stops dead, cut again: the blow squashes the
// whole sign, which shivers to a halt, while only the clapper swings on and dies away.
const css = `
.la-bell-off .la-bell-off__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-off .la-bell-off__thud { transform-box: view-box; transform-origin: 12px 23px; }
.la-bell-off:hover .la-bell-off__thud, .la-bell-off.la-on .la-bell-off__thud { animation: la-bell-off-thud 1s both; }
.la-bell-off .la-bell-off__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-off .la-bell-off__fx-patch-dome, .la-bell-off .la-bell-off__fx-patch-rim { opacity: 0; }
.la-bell-off:hover .la-bell-off__swing, .la-bell-off.la-on .la-bell-off__swing { animation: la-bell-off-swing 1s both; }
.la-bell-off:hover .la-bell-off__clapper, .la-bell-off.la-on .la-bell-off__clapper { animation: la-bell-off-clapper 1s linear both; }
.la-bell-off:hover .la-bell-off__slash, .la-bell-off.la-on .la-bell-off__slash { animation: la-bell-off-slash 1s both; }
.la-bell-off:hover .la-bell-off__fx-patch-dome, .la-bell-off.la-on .la-bell-off__fx-patch-dome { animation: la-bell-off-patch-dome 1s steps(1, end) both; }
.la-bell-off:hover .la-bell-off__fx-patch-rim, .la-bell-off.la-on .la-bell-off__fx-patch-rim { animation: la-bell-off-patch-rim 1s steps(1, end) both; }
@keyframes la-bell-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  15%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.2%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bell-off-patch-rim {
  0% { opacity: 0; }
  6.5% { opacity: 1; }
  54.2%, 100% { opacity: 0; }
}
@keyframes la-bell-off-patch-dome {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  54.2%, 100% { opacity: 0; }
}
@keyframes la-bell-off-swing {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  35% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  48% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  54.2%, 100% { transform: none; }
}
@keyframes la-bell-off-clapper {
  0% { transform: none; }
  3% { transform: none; }
  6% { transform: none; }
  9% { transform: none; }
  12% { transform: none; }
  15% { transform: rotate(0deg); }
  18% { transform: rotate(1.72deg); }
  21% { transform: rotate(3.3deg); }
  24% { transform: rotate(3.03deg); }
  27% { transform: rotate(1.97deg); }
  30% { transform: rotate(-0.09deg); }
  33% { transform: rotate(-2.94deg); }
  36% { transform: rotate(-4.6deg); }
  39% { transform: rotate(-5.95deg); }
  42% { transform: rotate(-5.52deg); }
  45% { transform: rotate(-3.49deg); }
  48% { transform: rotate(4.43deg); }
  51% { transform: rotate(6.63deg); }
  54% { transform: rotate(7.02deg); }
  54.2% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  76% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; animation-timing-function: ease-in-out; }
}
@keyframes la-bell-off-thud {
  0%, 54.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2% { transform: scale(1.04, .86); animation-timing-function: ease-in-out; }
  67.2% { transform: scale(.98, 1.04); animation-timing-function: ease-in-out; }
  72.2% { transform: scale(1.015, .975); animation-timing-function: ease-in-out; }
  76.7% { transform: scale(.995, 1.01); animation-timing-function: ease-in-out; }
  81.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-off .la-bell-off__thud, .la-bell-off .la-bell-off__swing, .la-bell-off .la-bell-off__clapper, .la-bell-off .la-bell-off__slash, .la-bell-off .la-bell-off__fx-patch-dome, .la-bell-off .la-bell-off__fx-patch-rim { animation: none !important; } }
`

export function BellOffIcon({ size = 24, animate, className, ...props }: BellOffIconProps) {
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
      className={`la-bell-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-off__thud">
        <g className="la-bell-off__swing">
          <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" />
          <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />
          <path className="la-bell-off__fx-patch-dome" d="M6.258 6.258A6 6 0 0 1 8.668 3.01" />
          <path className="la-bell-off__fx-patch-rim" d="M19.707 14.05c.28.415.72.954 1.033 1.277A1 1 0 0 1 20 17h-3" />
          <path className="la-bell-off__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
        <path className="la-bell-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BellOffIcon
