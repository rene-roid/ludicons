import type { SVGProps } from 'react'

export interface PanelLeftRightDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two edges that aren't fixed yet: both side panels are drawn in toward the middle, then shut at once into their
// own walls, leaving one clear window for a beat, and glide open again. Each edge skips the last 3u before its
// wall.
const css = `
.la-panel-left-right-dashed:hover .la-panel-left-right-dashed__a, .la-panel-left-right-dashed.la-on .la-panel-left-right-dashed__a { animation: la-panel-left-right-dashed-a 1.05s both; }
.la-panel-left-right-dashed:hover .la-panel-left-right-dashed__b, .la-panel-left-right-dashed.la-on .la-panel-left-right-dashed__b { animation: la-panel-left-right-dashed-b 1.05s both; }
@keyframes la-panel-left-right-dashed-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { transform: translateX(-2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  41.1% { transform: translateX(-2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  58% { transform: translateX(-2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-left-right-dashed-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { transform: translateX(2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  41.1% { transform: translateX(2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  58% { transform: translateX(2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-right-dashed .la-panel-left-right-dashed__a, .la-panel-left-right-dashed .la-panel-left-right-dashed__b { animation: none !important; } }
`

export function PanelLeftRightDashedIcon({ size = 24, animate, className, ...props }: PanelLeftRightDashedIconProps) {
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
      className={`la-panel-left-right-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g className="la-panel-left-right-dashed__a">
        <path d="M9 5V3" />
        <path d="M9 10V9" />
        <path d="M9 15v-1" />
        <path d="M9 21v-2" />
      </g>
      <g className="la-panel-left-right-dashed__b">
        <path d="M15 5V3" />
        <path d="M15 10V9" />
        <path d="M15 15v-1" />
        <path d="M15 21v-2" />
      </g>
    </svg>
  )
}

export default PanelLeftRightDashedIcon
