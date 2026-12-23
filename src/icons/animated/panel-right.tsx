import type { SVGProps } from 'react'

export interface PanelRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A drawer: the panel is pulled out wide, slammed shut into the right wall so the frame jolts, stays shut a beat
// and glides open again. The edge skips the last 3u before the wall, where the two lines would double.
const css = `
.la-panel-right:hover .la-panel-right__body, .la-panel-right.la-on .la-panel-right__body { animation: la-panel-right-jolt 1.05s both; }
.la-panel-right:hover .la-panel-right__edge, .la-panel-right.la-on .la-panel-right__edge { animation: la-panel-right-edge 1.05s both; }
@keyframes la-panel-right-jolt {
  0%, 43% { transform: none; animation-timing-function: steps(1, end); }
  43.1% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  47% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  51%, 100% { transform: none; }
}
@keyframes la-panel-right-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24%, 29% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateX(2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  43.1% { transform: translateX(2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  60% { transform: translateX(2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right .la-panel-right__body, .la-panel-right .la-panel-right__edge { animation: none !important; } }
`

export function PanelRightIcon({ size = 24, animate, className, ...props }: PanelRightIconProps) {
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
      className={`la-panel-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-right__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-right__edge" d="M15 3v18" />
      </g>
    </svg>
  )
}

export default PanelRightIcon
