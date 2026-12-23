import type { SVGProps } from 'react'

export interface RefreshCwOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refresh switched off: the slash pulls back into its corner and the ring heals behind it; the arrows wind back and start their
// turn, but half way round the slash strikes down again and stops them dead, its blow knocking them a pixel along the slash.
// Half a turn of the healed ring looks the same as rest, so the angle is dropped in the very step the cuts open again.
const css = `
.la-refresh-cw-off__fit, .la-refresh-cw-off__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw-off__fx-tl, .la-refresh-cw-off__fx-br { opacity: 0; }
.la-refresh-cw-off:hover .la-refresh-cw-off__knock, .la-refresh-cw-off.la-on .la-refresh-cw-off__knock { animation: la-refresh-cw-off-knock 1.1s steps(1, end) both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__fit, .la-refresh-cw-off.la-on .la-refresh-cw-off__fit { animation: la-refresh-cw-off-fit 1.1s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__spin, .la-refresh-cw-off.la-on .la-refresh-cw-off__spin { animation: la-refresh-cw-off-spin 1.1s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__fx-tl, .la-refresh-cw-off.la-on .la-refresh-cw-off__fx-tl { animation: la-refresh-cw-off-heal-tl 1.1s steps(1, end) both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__fx-br, .la-refresh-cw-off.la-on .la-refresh-cw-off__fx-br { animation: la-refresh-cw-off-heal-br 1.1s steps(1, end) both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__gate, .la-refresh-cw-off.la-on .la-refresh-cw-off__gate { animation: la-refresh-cw-off-gate 1.1s steps(1, end) both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__slash, .la-refresh-cw-off.la-on .la-refresh-cw-off__slash { animation: la-refresh-cw-off-slash 1.1s both; }
@keyframes la-refresh-cw-off-knock {
  0% { transform: none; }
  74% { transform: translate(1px, 1px); }
  86%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-fit {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  26%, 58% { transform: scale(.86); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-spin {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .6, .9); }
  71% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  71.1%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-heal-tl {
  0% { opacity: 0; }
  12% { opacity: 1; }
  71%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-off-heal-br {
  0% { opacity: 0; }
  8% { opacity: 1; }
  71.1%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-off-gate {
  0% { opacity: 1; }
  14.5% { opacity: 0; }
  65%, 100% { opacity: 1; }
}
@keyframes la-refresh-cw-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  15%, 63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw-off .la-refresh-cw-off__knock, .la-refresh-cw-off .la-refresh-cw-off__fit, .la-refresh-cw-off .la-refresh-cw-off__spin, .la-refresh-cw-off .la-refresh-cw-off__fx-tl, .la-refresh-cw-off .la-refresh-cw-off__fx-br, .la-refresh-cw-off .la-refresh-cw-off__gate, .la-refresh-cw-off .la-refresh-cw-off__slash { animation: none !important; } }
`

export function RefreshCwOffIcon({ size = 24, animate, className, ...props }: RefreshCwOffIconProps) {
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
      className={`la-refresh-cw-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-refresh-cw-off__knock">
        <g className="la-refresh-cw-off__fit">
          <g className="la-refresh-cw-off__spin">
            <path d="m21 8-2.26-2.26A9.75 9.75 0 0 0 12 3c-1 0-1.97.16-2.87.47" />
            <path d="M8 16H3v5" />
            <path d="M3 12c0-2.49 1-4.74 2.64-6.36" />
            <path d="m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64" />
            <path d="M21 12c0 1-.16 1.97-.47 2.87" />
            <path d="M21 3v5h-5" />
            <path className="la-refresh-cw-off__fx-tl" d="M5.64 5.64A9 9 0 0 1 9.13 3.47" />
            <path className="la-refresh-cw-off__fx-br" d="M18.36 18.36A9 9 0 0 0 20.53 14.87" />
          </g>
        </g>
        <g className="la-refresh-cw-off__gate">
          <path className="la-refresh-cw-off__slash" pathLength={1} d="M22 22 2 2" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCwOffIcon
