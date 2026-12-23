import type { SVGProps } from 'react'

export interface PanelLeftDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An edge that isn't fixed yet: the dashes are drawn across to the far side one after another, like a curtain on a
// rail, held there, and drawn back in the same order.
const css = `
.la-panel-left-dashed:hover .la-panel-left-dashed__dash-1, .la-panel-left-dashed.la-on .la-panel-left-dashed__dash-1 { animation: la-panel-left-dashed-draw .95s both; }
.la-panel-left-dashed:hover .la-panel-left-dashed__dash-2, .la-panel-left-dashed.la-on .la-panel-left-dashed__dash-2 { animation: la-panel-left-dashed-draw .95s 0.05s both; }
.la-panel-left-dashed:hover .la-panel-left-dashed__dash-3, .la-panel-left-dashed.la-on .la-panel-left-dashed__dash-3 { animation: la-panel-left-dashed-draw .95s 0.1s both; }
.la-panel-left-dashed:hover .la-panel-left-dashed__dash-4, .la-panel-left-dashed.la-on .la-panel-left-dashed__dash-4 { animation: la-panel-left-dashed-draw .95s 0.15s both; }
@keyframes la-panel-left-dashed-draw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  38%, 52% { transform: translateX(7px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-dashed .la-panel-left-dashed__dash-1, .la-panel-left-dashed .la-panel-left-dashed__dash-2, .la-panel-left-dashed .la-panel-left-dashed__dash-3, .la-panel-left-dashed .la-panel-left-dashed__dash-4 { animation: none !important; } }
`

export function PanelLeftDashedIcon({ size = 24, animate, className, ...props }: PanelLeftDashedIconProps) {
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
      className={`la-panel-left-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-panel-left-dashed__dash-1" d="M9 3v2" />
      <path className="la-panel-left-dashed__dash-2" d="M9 9v1" />
      <path className="la-panel-left-dashed__dash-3" d="M9 14v1" />
      <path className="la-panel-left-dashed__dash-4" d="M9 19v2" />
    </svg>
  )
}

export default PanelLeftDashedIcon
