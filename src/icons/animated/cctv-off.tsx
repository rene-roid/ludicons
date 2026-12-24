import { type SVGProps, useId } from 'react'

export interface CctvOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not watching: the slash pulls back into its corner and the camera heals behind it, looks up with its light on and
// sweeps down, but the slash comes down across it again and the light goes out as it sinks back to its post.
const css = `
.la-cctv-off .la-cctv-off__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv-off .la-cctv-off__fx-heal, .la-cctv-off .la-cctv-off__fx-whole { opacity: 0; }
.la-cctv-off:hover .la-cctv-off__slash, .la-cctv-off.la-on .la-cctv-off__slash { animation: la-cctv-off-slash 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-whole, .la-cctv-off.la-on .la-cctv-off__fx-whole { animation: la-cctv-off-fx-whole 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-heal, .la-cctv-off.la-on .la-cctv-off__fx-heal { animation: la-cctv-off-fx-heal 1s both; }
.la-cctv-off:hover .la-cctv-off__cam, .la-cctv-off.la-on .la-cctv-off__cam { animation: la-cctv-off-cam 1s both; }
.la-cctv-off:hover .la-cctv-off__light, .la-cctv-off.la-on .la-cctv-off__light { animation: la-cctv-off-light 1s both; }
@keyframes la-cctv-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  78%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cctv-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15%, 61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  78%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-cctv-off-cam {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-cctv-off-light {
  0%, 17% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 68% { stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv-off .la-cctv-off__slash, .la-cctv-off .la-cctv-off__fx-whole, .la-cctv-off .la-cctv-off__fx-heal, .la-cctv-off .la-cctv-off__cam, .la-cctv-off .la-cctv-off__light { animation: none !important; } }
`

export function CctvOffIcon({ size = 24, animate, className, ...props }: CctvOffIconProps) {
  const id = `la-cctv-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cctv-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-cctv-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="9" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-cctv-off__cam">
        <path d="m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448" />
        <path d="m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037" />
        <path className="la-cctv-off__light" d="M7 9h.01" />
      </g>
      <g className="la-cctv-off__fx-whole" mask={`url(#${id}-healed)`}>
        <g className="la-cctv-off__cam">
          <path className="la-cctv-off__fx-whole-lens" d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
          <path className="la-cctv-off__fx-whole-body" d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        </g>
      </g>
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902" />
      <path d="M2 21v-4" />
      <path className="la-cctv-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CctvOffIcon
