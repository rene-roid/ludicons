import type { SVGProps } from 'react'

export interface AlignCenterVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides
// with their sizes swapped, the long one short and the short one long, then close in again and swap back.
const css = `
.la-align-center-vertical .la-align-center-vertical__fx-long { opacity: 0; }
.la-align-center-vertical .la-align-center-vertical__fx-short { opacity: 0; }
.la-align-center-vertical:hover .la-align-center-vertical__halves, .la-align-center-vertical.la-on .la-align-center-vertical__halves { animation: la-align-center-vertical-halves 1.05s both; }
.la-align-center-vertical:hover .la-align-center-vertical__fx-long, .la-align-center-vertical.la-on .la-align-center-vertical__fx-long { animation: la-align-center-vertical-long 1.05s both; }
.la-align-center-vertical:hover .la-align-center-vertical__fx-short, .la-align-center-vertical.la-on .la-align-center-vertical__fx-short { animation: la-align-center-vertical-short 1.05s both; }
@keyframes la-align-center-vertical-halves {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 1; }
}
@keyframes la-align-center-vertical-long {
  0% { opacity: 0; x: 2px; y: 4px; width: 20px; height: 6px; stroke-dasharray: 4px 8px 16.28px 8px 17.28px 0px; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; x: 2px; y: 4px; width: 20px; height: 6px; stroke-dasharray: 4px 8px 16.28px 8px 17.28px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { opacity: 1; x: 5.8px; y: 4px; width: 12.4px; height: 6px; stroke-dasharray: 0.2px 8px 8.68px 8px 9.68px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { opacity: 1; x: 5px; y: 4px; width: 14px; height: 6px; stroke-dasharray: 1px 8px 10.28px 8px 11.28px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { opacity: 1; x: 5.8px; y: 4px; width: 12.4px; height: 6px; stroke-dasharray: 0.2px 8px 8.68px 8px 9.68px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { opacity: 1; x: 2px; y: 4px; width: 20px; height: 6px; stroke-dasharray: 4px 8px 16.28px 8px 17.28px 0px; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; x: 2px; y: 4px; width: 20px; height: 6px; stroke-dasharray: 4px 8px 16.28px 8px 17.28px 0px; }
}
@keyframes la-align-center-vertical-short {
  0% { opacity: 0; x: 5px; y: 14px; width: 14px; height: 6px; stroke-dasharray: 1px 8px 10.28px 8px 11.28px 0px; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; x: 5px; y: 14px; width: 14px; height: 6px; stroke-dasharray: 1px 8px 10.28px 8px 11.28px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { opacity: 1; x: 5.8px; y: 14px; width: 12.4px; height: 6px; stroke-dasharray: 0.2px 8px 8.68px 8px 9.68px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { opacity: 1; x: 2px; y: 14px; width: 20px; height: 6px; stroke-dasharray: 4px 8px 16.28px 8px 17.28px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { opacity: 1; x: 5.8px; y: 14px; width: 12.4px; height: 6px; stroke-dasharray: 0.2px 8px 8.68px 8px 9.68px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { opacity: 1; x: 5px; y: 14px; width: 14px; height: 6px; stroke-dasharray: 1px 8px 10.28px 8px 11.28px 0px; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; x: 5px; y: 14px; width: 14px; height: 6px; stroke-dasharray: 1px 8px 10.28px 8px 11.28px 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-center-vertical .la-align-center-vertical__halves, .la-align-center-vertical .la-align-center-vertical__fx-long, .la-align-center-vertical .la-align-center-vertical__fx-short { animation: none !important; } }
`

export function AlignCenterVerticalIcon({ size = 24, animate, className, ...props }: AlignCenterVerticalIconProps) {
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
      className={`la-align-center-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v20" />
      <g className="la-align-center-vertical__halves">
        <path d="M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4" />
        <path d="M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" />
        <path d="M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" />
        <path d="M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
      </g>
      {/* the same boxes in one piece each, the line's gap cut by the dashes, so they can change length */}
      <rect className="la-align-center-vertical__fx-long" width="20" height="6" x="2" y="4" rx="2" />
      <rect className="la-align-center-vertical__fx-short" width="14" height="6" x="5" y="14" rx="2" />
    </svg>
  )
}

export default AlignCenterVerticalIcon
