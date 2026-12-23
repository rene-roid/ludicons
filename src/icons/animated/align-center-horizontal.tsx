import type { SVGProps } from 'react'

export interface AlignCenterHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides
// with their sizes swapped, the long one short and the short one long, then close in again and swap back.
const css = `
.la-align-center-horizontal .la-align-center-horizontal__fx-long { opacity: 0; }
.la-align-center-horizontal .la-align-center-horizontal__fx-short { opacity: 0; }
.la-align-center-horizontal:hover .la-align-center-horizontal__halves, .la-align-center-horizontal.la-on .la-align-center-horizontal__halves { animation: la-align-center-horizontal-halves 1.05s both; }
.la-align-center-horizontal:hover .la-align-center-horizontal__fx-long, .la-align-center-horizontal.la-on .la-align-center-horizontal__fx-long { animation: la-align-center-horizontal-long 1.05s both; }
.la-align-center-horizontal:hover .la-align-center-horizontal__fx-short, .la-align-center-horizontal.la-on .la-align-center-horizontal__fx-short { animation: la-align-center-horizontal-short 1.05s both; }
@keyframes la-align-center-horizontal-halves {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 1; }
}
@keyframes la-align-center-horizontal-long {
  0% { opacity: 0; x: 4px; y: 2px; width: 6px; height: 20px; stroke-dasharray: 9.14px 8px 16.28px 8px 8.14px 0px; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; x: 4px; y: 2px; width: 6px; height: 20px; stroke-dasharray: 9.14px 8px 16.28px 8px 8.14px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { opacity: 1; x: 4px; y: 5.8px; width: 6px; height: 12.4px; stroke-dasharray: 5.34px 8px 8.68px 8px 4.34px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { opacity: 1; x: 4px; y: 5px; width: 6px; height: 14px; stroke-dasharray: 6.14px 8px 10.28px 8px 5.14px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { opacity: 1; x: 4px; y: 5.8px; width: 6px; height: 12.4px; stroke-dasharray: 5.34px 8px 8.68px 8px 4.34px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { opacity: 1; x: 4px; y: 2px; width: 6px; height: 20px; stroke-dasharray: 9.14px 8px 16.28px 8px 8.14px 0px; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; x: 4px; y: 2px; width: 6px; height: 20px; stroke-dasharray: 9.14px 8px 16.28px 8px 8.14px 0px; }
}
@keyframes la-align-center-horizontal-short {
  0% { opacity: 0; x: 14px; y: 5px; width: 6px; height: 14px; stroke-dasharray: 6.14px 8px 10.28px 8px 5.14px 0px; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; x: 14px; y: 5px; width: 6px; height: 14px; stroke-dasharray: 6.14px 8px 10.28px 8px 5.14px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { opacity: 1; x: 14px; y: 5.8px; width: 6px; height: 12.4px; stroke-dasharray: 5.34px 8px 8.68px 8px 4.34px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { opacity: 1; x: 14px; y: 2px; width: 6px; height: 20px; stroke-dasharray: 9.14px 8px 16.28px 8px 8.14px 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { opacity: 1; x: 14px; y: 5.8px; width: 6px; height: 12.4px; stroke-dasharray: 5.34px 8px 8.68px 8px 4.34px 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { opacity: 1; x: 14px; y: 5px; width: 6px; height: 14px; stroke-dasharray: 6.14px 8px 10.28px 8px 5.14px 0px; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; x: 14px; y: 5px; width: 6px; height: 14px; stroke-dasharray: 6.14px 8px 10.28px 8px 5.14px 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-center-horizontal .la-align-center-horizontal__halves, .la-align-center-horizontal .la-align-center-horizontal__fx-long, .la-align-center-horizontal .la-align-center-horizontal__fx-short { animation: none !important; } }
`

export function AlignCenterHorizontalIcon({ size = 24, animate, className, ...props }: AlignCenterHorizontalIconProps) {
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
      className={`la-align-center-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 12h20" />
      <g className="la-align-center-horizontal__halves">
        <path d="M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
        <path d="M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" />
        <path d="M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1" />
        <path d="M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" />
      </g>
      {/* the same boxes in one piece each, the line's gap cut by the dashes, so they can change length */}
      <rect className="la-align-center-horizontal__fx-long" width="6" height="20" x="4" y="2" rx="2" />
      <rect className="la-align-center-horizontal__fx-short" width="6" height="14" x="14" y="5" rx="2" />
    </svg>
  )
}

export default AlignCenterHorizontalIcon
