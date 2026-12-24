import { type SVGProps, useId } from 'react'

export interface Plug2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: it backs off, a socket comes down, the prongs are pushed home and the power flows up through the body until it is full;
// then it drains away again and the socket lets go.
const css = `
.la-plug-2 .la-plug-2__fx-wall { opacity: 0; transform-box: view-box; transform-origin: 12px 0; }
.la-plug-2 .la-plug-2__fx-charge { opacity: 0; }
.la-plug-2:hover .la-plug-2__plug, .la-plug-2.la-on .la-plug-2__plug { animation: la-plug-2-plug 1.05s both; }
.la-plug-2:hover .la-plug-2__cord, .la-plug-2.la-on .la-plug-2__cord { animation: la-plug-2-cord 1.05s both; }
.la-plug-2:hover .la-plug-2__fx-wall, .la-plug-2.la-on .la-plug-2__fx-wall { animation: la-plug-2-fx-wall 1.05s both; }
.la-plug-2:hover .la-plug-2__fx-charge, .la-plug-2.la-on .la-plug-2__fx-charge { animation: la-plug-2-fx-charge 1.05s both; }
@keyframes la-plug-2-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 23.81% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  37.14%, 100% { transform: none; }
}
@keyframes la-plug-2-cord {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 23.81% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.9; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  37.14%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-plug-2-fx-wall {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 76.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-plug-2-fx-charge {
  0% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  55.24%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.33% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-plug-2 .la-plug-2__plug, .la-plug-2 .la-plug-2__cord, .la-plug-2 .la-plug-2__fx-wall, .la-plug-2 .la-plug-2__fx-charge { animation: none !important; } }
`

export function Plug2Icon({ size = 24, animate, className, ...props }: Plug2IconProps) {
  const id = `la-plug-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-plug-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d="M6 11V8h12v3a6 6 0 1 1-12 0" />
        </clipPath>
      </defs>
      <path className="la-plug-2__cord" pathLength={1} d="M12 17v5" />
      <g className="la-plug-2__plug">
        <path d="M9 2v6" />
        <path d="M15 2v6" />
        <path d="M5 8h14" />
        <path d="M6 11V8h12v3a6 6 0 1 1-12 0" />
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-plug-2__fx-charge" fill="currentColor" stroke="none" d="M5 7h14v11H5z" />
        </g>
      </g>
      <rect className="la-plug-2__fx-wall" x="4.5" y=".3" width="15" height="4.4" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default Plug2Icon
