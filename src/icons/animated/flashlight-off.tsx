import { type SVGProps, useId } from 'react'

export interface FlashlightOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of battery: the slash pulls out and the flashlight swings down to aim; its beam opens, sinks, tries once more
// and goes out, and the flashlight swings back up and is crossed out again. The gap beside the slash is cut by a mask
// that runs with it.
const css = `
.la-flashlight-off .la-flashlight-off__torch { transform-box: view-box; transform-origin: 12px 12px; }
.la-flashlight-off .la-flashlight-off__fx-beam { opacity: 0; transform-box: view-box; transform-origin: 12.9px 11.1px; }
.la-flashlight-off .la-flashlight-off__fx-whole { opacity: 0; }
.la-flashlight-off:hover .la-flashlight-off__torch, .la-flashlight-off.la-on .la-flashlight-off__torch { animation: la-flashlight-off-torch 1.15s both; }
.la-flashlight-off:hover .la-flashlight-off__cut, .la-flashlight-off.la-on .la-flashlight-off__cut { animation: la-flashlight-off-cut 1.15s both; }
.la-flashlight-off:hover .la-flashlight-off__fx-whole, .la-flashlight-off.la-on .la-flashlight-off__fx-whole { animation: la-flashlight-off-whole 1.15s both; }
.la-flashlight-off:hover .la-flashlight-off__slash, .la-flashlight-off.la-on .la-flashlight-off__slash { animation: la-flashlight-off-slash 1.15s both; }
.la-flashlight-off:hover .la-flashlight-off__fx-beam, .la-flashlight-off.la-on .la-flashlight-off__fx-beam { animation: la-flashlight-off-beam 1.15s both; }
@keyframes la-flashlight-off-torch {
  0%, 7.83% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.57%, 60% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-flashlight-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.83% { opacity: 0; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 1; }
}
@keyframes la-flashlight-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-flashlight-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.04% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  78.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  93.91%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-flashlight-off-beam {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  26.96% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  36.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.09% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.91% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  65.22% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  65.39%, 100% { opacity: 0; transform: scale(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-flashlight-off .la-flashlight-off__torch, .la-flashlight-off .la-flashlight-off__cut, .la-flashlight-off .la-flashlight-off__fx-whole, .la-flashlight-off .la-flashlight-off__slash, .la-flashlight-off .la-flashlight-off__fx-beam { animation: none !important; } }
`

export function FlashlightOffIcon({ size = 24, animate, className, ...props }: FlashlightOffIconProps) {
  const id = `la-flashlight-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flashlight-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-flashlight-off__slash" pathLength={1} stroke="#000" strokeWidth={5} d="m3.77 .23 20 20" />
        </mask>
      </defs>
      <g className="la-flashlight-off__cut">
        <path d="M11.652 6H18" />
        <path d="M12 13v1" />
        <path d="M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6" />
        <path d="M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-flashlight-off__torch">
          <path className="la-flashlight-off__fx-whole" d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1zM12 13v1M6 6h12" />
        </g>
      </g>
      <path className="la-flashlight-off__fx-beam" fill="currentColor" stroke="none" d="M10.7 8.9 15.9 1.7A9.9 9.9 0 0 1 22.3 8.1L15.1 13.3z" />
      <path className="la-flashlight-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default FlashlightOffIcon
