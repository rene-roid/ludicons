import { type SVGProps } from 'react'

export interface HandleBottomRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resize: the panel the handle belongs to is drawn from its corners, the handle drags its corner in to make it smaller and back
// out again, and the panel's outline draws back into its corners.
const css = `
.la-handle-bottom-right .la-handle-bottom-right__fx-near, .la-handle-bottom-right .la-handle-bottom-right__fx-far { opacity: 0; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-near, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-near, .la-handle-bottom-right:hover .la-handle-bottom-right__fx-far, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-far { animation: la-handle-bottom-right-panel 1.05s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__corner, .la-handle-bottom-right.la-on .la-handle-bottom-right__corner { animation: la-handle-bottom-right-corner 1.05s both; }
@keyframes la-handle-bottom-right-panel {
  0% { opacity: 1; stroke-width: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10%, 88% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 26% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.02 3; stroke-dashoffset: .01; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46%, 51% { stroke-dasharray: 0.7446 3; stroke-dashoffset: -0.1277; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { stroke-dasharray: 1.02 3; stroke-dashoffset: .01; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; stroke-width: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  97.2%, 100% { opacity: 0; stroke-width: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; }
}
@keyframes la-handle-bottom-right-corner {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46%, 51% { transform: translate(-5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-handle-bottom-right .la-handle-bottom-right__fx-near, .la-handle-bottom-right .la-handle-bottom-right__fx-far, .la-handle-bottom-right .la-handle-bottom-right__corner { animation: none !important; } }
`

export function HandleBottomRightIcon({ size = 24, animate, className, ...props }: HandleBottomRightIconProps) {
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
      className={`la-handle-bottom-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-handle-bottom-right__fx-near" pathLength={1} d="M2 22V4a2 2 0 0 1 2-2h18" />
      <g className="la-handle-bottom-right__corner">
        <path className="la-handle-bottom-right__fx-far" pathLength={1} d="M2 22h18a2 2 0 0 0 2-2V2" />
        <path d="M21 8 8 21" />
        <path d="m21 15-6 6" />
      </g>
    </svg>
  )
}

export default HandleBottomRightIcon
