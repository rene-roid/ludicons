import type { SVGProps } from 'react'

export interface PanelTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A drawer: the panel is pulled out wide, slammed shut into the top wall so the frame jolts, stays shut a beat and
// glides open again. The edge skips the last 3u before the wall, where the two lines would double.
const css = `
.la-panel-top:hover .la-panel-top__body, .la-panel-top.la-on .la-panel-top__body { animation: la-panel-top-jolt 1.05s both; }
.la-panel-top:hover .la-panel-top__edge, .la-panel-top.la-on .la-panel-top__edge { animation: la-panel-top-edge 1.05s both; }
@keyframes la-panel-top-jolt {
  0%, 43% { transform: none; animation-timing-function: steps(1, end); }
  43.1% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  47% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  51%, 100% { transform: none; }
}
@keyframes la-panel-top-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24%, 29% { transform: translateY(5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  43.1% { transform: translateY(-2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  60% { transform: translateY(-2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top .la-panel-top__body, .la-panel-top .la-panel-top__edge { animation: none !important; } }
`

export function PanelTopIcon({ size = 24, animate, className, ...props }: PanelTopIconProps) {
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
      className={`la-panel-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-panel-top__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-top__edge" d="M3 9h18" />
      </g>
    </svg>
  )
}

export default PanelTopIcon
