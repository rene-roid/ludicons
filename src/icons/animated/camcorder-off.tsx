import { type SVGProps, useId } from 'react'

export interface CamcorderOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not recording: the slash pulls back into its corner and the camcorder heals behind it, the lens zooms in and the
// record light comes on, but the slash comes down across it again, the light goes out and the lens zooms back.
const css = `
.la-camcorder-off .la-camcorder-off__lens { transform-box: view-box; transform-origin: 8px 10px; }
.la-camcorder-off .la-camcorder-off__fx-rec { opacity: 0; transform-box: view-box; transform-origin: 17.5px 12px; }
.la-camcorder-off .la-camcorder-off__fx-heal, .la-camcorder-off .la-camcorder-off__fx-whole { opacity: 0; }
.la-camcorder-off:hover .la-camcorder-off__slash, .la-camcorder-off.la-on .la-camcorder-off__slash { animation: la-camcorder-off-slash 1.05s both; }
.la-camcorder-off:hover .la-camcorder-off__fx-whole, .la-camcorder-off.la-on .la-camcorder-off__fx-whole { animation: la-camcorder-off-fx-whole 1.05s both; }
.la-camcorder-off:hover .la-camcorder-off__fx-heal, .la-camcorder-off.la-on .la-camcorder-off__fx-heal { animation: la-camcorder-off-fx-heal 1.05s both; }
.la-camcorder-off:hover .la-camcorder-off__lens, .la-camcorder-off.la-on .la-camcorder-off__lens { animation: la-camcorder-off-lens 1.05s both; }
.la-camcorder-off:hover .la-camcorder-off__fx-rec, .la-camcorder-off.la-on .la-camcorder-off__fx-rec { animation: la-camcorder-off-fx-rec 1.05s both; }
@keyframes la-camcorder-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  54.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  70.48%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camcorder-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  70.48%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29%, 54.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  70.48%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-camcorder-off-lens {
  0%, 12.38% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.29%, 62.86% { transform: scale(1.6); stroke-width: 1.25px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camcorder-off-fx-rec {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.29%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.81% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  83.9%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder-off .la-camcorder-off__slash, .la-camcorder-off .la-camcorder-off__fx-whole, .la-camcorder-off .la-camcorder-off__fx-heal, .la-camcorder-off .la-camcorder-off__lens, .la-camcorder-off .la-camcorder-off__fx-rec { animation: none !important; } }
`

export function CamcorderOffIcon({ size = 24, animate, className, ...props }: CamcorderOffIconProps) {
  const id = `la-camcorder-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-camcorder-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-camcorder-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="9" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
      </defs>
      <path className="la-camcorder-off__lens" d="M10 10a2 2 0 1 1-2-2" />
      <path d="M10.002 4.344A6 6 0 0 1 13.659 8H20a2 2 0 0 1 2 2v4a2 2 0 0 1-.767 1.575" />
      <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
      <path d="M12 16h4" />
      <path d="M13.123 13.123a6 6 0 1 1-8.246-8.246" />
      <g className="la-camcorder-off__fx-whole" mask={`url(#${id}-healed)`}>
        <path className="la-camcorder-off__fx-whole-body" d="M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
        <circle className="la-camcorder-off__lens la-camcorder-off__fx-whole-lens" cx="8" cy="10" r="2" />
        <circle className="la-camcorder-off__fx-whole-ring" cx="8" cy="10" r="6" />
      </g>
      <circle className="la-camcorder-off__fx-rec" cx="17.5" cy="12" r="2" fill="currentColor" stroke="none" />
      <path className="la-camcorder-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CamcorderOffIcon
