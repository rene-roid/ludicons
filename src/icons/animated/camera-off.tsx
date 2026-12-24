import { type SVGProps, useId } from 'react'

export interface CameraOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No pictures: the slash pulls back into its corner and the camera heals behind it, the lens turns in and then wide
// open to focus, but the slash comes down across it before a picture is taken, and the lens closes to its size.
const css = `
.la-camera-off .la-camera-off__lens { transform-box: view-box; transform-origin: 12px 13px; }
.la-camera-off .la-camera-off__fx-heal, .la-camera-off .la-camera-off__fx-whole { opacity: 0; }
.la-camera-off:hover .la-camera-off__slash, .la-camera-off.la-on .la-camera-off__slash { animation: la-camera-off-slash 1s both; }
.la-camera-off:hover .la-camera-off__fx-whole, .la-camera-off.la-on .la-camera-off__fx-whole { animation: la-camera-off-fx-whole 1s both; }
.la-camera-off:hover .la-camera-off__fx-heal, .la-camera-off.la-on .la-camera-off__fx-heal { animation: la-camera-off-fx-heal 1s both; }
.la-camera-off:hover .la-camera-off__lens, .la-camera-off.la-on .la-camera-off__lens { animation: la-camera-off-lens 1s both; }
@keyframes la-camera-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  71%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camera-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  71%, 100% { opacity: 0; }
}
@keyframes la-camera-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15%, 54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  71%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-camera-off-lens {
  0%, 13% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: scale(0.72); stroke-width: 2.78px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 64% { transform: scale(1.45); stroke-width: 1.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-camera-off .la-camera-off__slash, .la-camera-off .la-camera-off__fx-whole, .la-camera-off .la-camera-off__fx-heal, .la-camera-off .la-camera-off__lens { animation: none !important; } }
`

export function CameraOffIcon({ size = 24, animate, className, ...props }: CameraOffIconProps) {
  const id = `la-camera-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-camera-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-camera-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="9" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
      </defs>
      <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
      <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
      <path className="la-camera-off__lens" d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
      <g className="la-camera-off__fx-whole" mask={`url(#${id}-healed)`}>
        <path className="la-camera-off__fx-whole-body" d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
        <circle className="la-camera-off__lens la-camera-off__fx-whole-lens" cx="12" cy="13" r="3" />
      </g>
      <path className="la-camera-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CameraOffIcon
