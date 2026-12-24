import { type SVGProps, useId } from 'react'

export interface PlugZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the bolt runs down into the plug, which fills up solid from the prongs, holds its charge and passes it on down the cord as
// the next bolt comes in behind it.
const css = `
.la-plug-zap .la-plug-zap__fx-charge { opacity: 0; }
.la-plug-zap:hover .la-plug-zap__bolt, .la-plug-zap.la-on .la-plug-zap__bolt { animation: la-plug-zap-bolt 1s both; }
.la-plug-zap:hover .la-plug-zap__fx-charge, .la-plug-zap.la-on .la-plug-zap__fx-charge { animation: la-plug-zap-fx-charge 1s both; }
@keyframes la-plug-zap-bolt {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  21.1% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-plug-zap-fx-charge {
  0% { opacity: 1; transform: translate(9.6px, -9.6px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translate(9.6px, -9.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83% { opacity: 1; transform: translate(-9.6px, 9.6px); animation-timing-function: steps(1, end); }
  83.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-plug-zap .la-plug-zap__bolt, .la-plug-zap .la-plug-zap__fx-charge { animation: none !important; } }
`

export function PlugZapIcon({ size = 24, animate, className, ...props }: PlugZapIconProps) {
  const id = `la-plug-zap-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-plug-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        </clipPath>
      </defs>
      <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
      <path d="m2 22 3-3" />
      <path d="M7.5 13.5 10 11" />
      <path d="M10.5 16.5 13 14" />
      <g clipPath={`url(#${id}-body)`}>
        <path className="la-plug-zap__fx-charge" fill="currentColor" stroke="none" d="m7.4 7 9.6 9.6-9.6 9.6-9.6-9.6z" />
      </g>
      <path className="la-plug-zap__bolt" pathLength={1} d="m18 3-4 4h6l-4 4" />
    </svg>
  )
}

export default PlugZapIcon
