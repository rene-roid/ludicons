import { type SVGProps } from 'react'

export interface RefreshCwOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refresh cut off: the slash pulls out, the ring heals, the arrows wind back and start their lap, but half way
// round the slash strikes down and stops them dead. Half a turn of the healed ring looks the same as rest, so
// the angle is dropped in the very step in which the cuts open again.
const css = `
.la-refresh-cw-off .la-refresh-cw-off__fx-heal { opacity: 0; }
.la-refresh-cw-off .la-refresh-cw-off__fit, .la-refresh-cw-off .la-refresh-cw-off__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw-off:hover .la-refresh-cw-off__knock, .la-refresh-cw-off.la-on .la-refresh-cw-off__knock { animation: la-refresh-cw-off-knock 0.92s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__fx-heal, .la-refresh-cw-off.la-on .la-refresh-cw-off__fx-heal { animation: la-refresh-cw-off-heal 0.92s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__fit, .la-refresh-cw-off.la-on .la-refresh-cw-off__fit { animation: la-refresh-cw-off-fit 0.92s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__spin, .la-refresh-cw-off.la-on .la-refresh-cw-off__spin { animation: la-refresh-cw-off-spin 0.92s both; }
.la-refresh-cw-off:hover .la-refresh-cw-off__slash, .la-refresh-cw-off.la-on .la-refresh-cw-off__slash { animation: la-refresh-cw-off-slash 0.92s both; }
@keyframes la-refresh-cw-off-knock {
  0%, 68.48% { transform: none; animation-timing-function: steps(1, end); }
  68.59% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.13%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-heal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.78% { opacity: 1; animation-timing-function: steps(1, end); }
  68.59%, 100% { opacity: 0; }
}
@keyframes la-refresh-cw-off-fit {
  0%, 9.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.35%, 64.13% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.59%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-spin {
  0%, 9.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.35% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.5, 0, .6, .9); }
  68.48% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  68.59%, 100% { transform: none; }
}
@keyframes la-refresh-cw-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  14.24% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  57.61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw-off .la-refresh-cw-off__knock, .la-refresh-cw-off .la-refresh-cw-off__fx-heal, .la-refresh-cw-off .la-refresh-cw-off__fit, .la-refresh-cw-off .la-refresh-cw-off__spin, .la-refresh-cw-off .la-refresh-cw-off__slash { animation: none !important; } }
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
            <path className="la-refresh-cw-off__fx-heal" d="M5.64 5.64A9 9 0 0 1 9.13 3.47M18.36 18.36A9 9 0 0 0 20.53 14.87" />
          </g>
        </g>
        <path className="la-refresh-cw-off__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default RefreshCwOffIcon
