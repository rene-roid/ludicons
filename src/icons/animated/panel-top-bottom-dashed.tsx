import type { SVGProps } from 'react'

export interface PanelTopBottomDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two edges that aren't fixed yet: both side panels are drawn in toward the middle, then shut at once into their
// own walls, leaving one clear window for a beat, and glide open again. Each edge skips the last 3u before its
// wall.
const css = `
.la-panel-top-bottom-dashed:hover .la-panel-top-bottom-dashed__a, .la-panel-top-bottom-dashed.la-on .la-panel-top-bottom-dashed__a { animation: la-panel-top-bottom-dashed-a 1.05s both; }
.la-panel-top-bottom-dashed:hover .la-panel-top-bottom-dashed__b, .la-panel-top-bottom-dashed.la-on .la-panel-top-bottom-dashed__b { animation: la-panel-top-bottom-dashed-b 1.05s both; }
@keyframes la-panel-top-bottom-dashed-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { transform: translateY(-2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  41.1% { transform: translateY(-2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  58% { transform: translateY(-2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@keyframes la-panel-top-bottom-dashed-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { transform: translateY(2.8px); opacity: 1; animation-timing-function: steps(1, end); }
  41.1% { transform: translateY(2.8px); opacity: 0; animation-timing-function: steps(1, end); }
  58% { transform: translateY(2.6px); opacity: 1; animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  88%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-bottom-dashed .la-panel-top-bottom-dashed__a, .la-panel-top-bottom-dashed .la-panel-top-bottom-dashed__b { animation: none !important; } }
`

export function PanelTopBottomDashedIcon({ size = 24, animate, className, ...props }: PanelTopBottomDashedIconProps) {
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
      className={`la-panel-top-bottom-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g className="la-panel-top-bottom-dashed__a">
        <path d="M3 9h2" />
        <path d="M9 9h1" />
        <path d="M14 9h1" />
        <path d="M19 9h2" />
      </g>
      <g className="la-panel-top-bottom-dashed__b">
        <path d="M3 15h2" />
        <path d="M9 15h1" />
        <path d="M14 15h1" />
        <path d="M19 15h2" />
      </g>
    </svg>
  )
}

export default PanelTopBottomDashedIcon
