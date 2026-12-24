import { type SVGProps, useId } from 'react'

export interface PlugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: it backs off, a socket comes down, the prongs are pushed home and the power flows up through the body until it is full;
// then it drains away again and the socket lets go.
const css = `
.la-plug .la-plug__fx-wall { opacity: 0; transform-box: view-box; transform-origin: 12px 0; }
.la-plug .la-plug__fx-charge { opacity: 0; }
.la-plug:hover .la-plug__plug, .la-plug.la-on .la-plug__plug { animation: la-plug-plug 1.05s both; }
.la-plug:hover .la-plug__cord, .la-plug.la-on .la-plug__cord { animation: la-plug-cord 1.05s both; }
.la-plug:hover .la-plug__fx-wall, .la-plug.la-on .la-plug__fx-wall { animation: la-plug-fx-wall 1.05s both; }
.la-plug:hover .la-plug__fx-charge, .la-plug.la-on .la-plug__fx-charge { animation: la-plug-fx-charge 1.05s both; }
@keyframes la-plug-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 23.81% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  37.14%, 100% { transform: none; }
}
@keyframes la-plug-cord {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 23.81% { stroke-dasharray: 0.13 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  37.14%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-plug-fx-wall {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 76.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-plug-fx-charge {
  0% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  55.24%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.33% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-plug .la-plug__plug, .la-plug .la-plug__cord, .la-plug .la-plug__fx-wall, .la-plug .la-plug__fx-charge { animation: none !important; } }
`

export function PlugIcon({ size = 24, animate, className, ...props }: PlugIconProps) {
  const id = `la-plug-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-plug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
        </clipPath>
        <mask id={`${id}-bolt`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.7} d="M13 9.2 10.2 12.6h3.6L11 16" />
        </mask>
      </defs>
      <path className="la-plug__cord" pathLength={1} d="M12 22v-5" />
      <g className="la-plug__plug">
        <path d="M15 8V2" />
        <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
        <path d="M9 8V2" />
        <g clipPath={`url(#${id}-body)`}>
          <g mask={`url(#${id}-bolt)`}>
            <path className="la-plug__fx-charge" fill="currentColor" stroke="none" d="M5 7h14v11H5z" />
          </g>
        </g>
      </g>
      <rect className="la-plug__fx-wall" x="4.5" y=".3" width="15" height="4.4" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default PlugIcon
