import { type SVGProps, useId } from 'react'

export interface PanelsRightBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Layout rebuilt: the bottom panel slides shut against the floor and the sidebar against the right wall, so the window is one empty
// pane; then the sidebar slides back in, and the bottom panel comes up beside it. The clip keeps both dividers inside the frame's corners.
const css = `
.la-panels-right-bottom:hover .la-panels-right-bottom__side, .la-panels-right-bottom.la-on .la-panels-right-bottom__side { animation: la-panels-right-bottom-side 1s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__floor, .la-panels-right-bottom.la-on .la-panels-right-bottom__floor { animation: la-panels-right-bottom-floor 1s both; }
@keyframes la-panels-right-bottom-side {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  36%, 42% { transform: translateX(6px); animation-timing-function: cubic-bezier(.2, .4, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-panels-right-bottom-floor {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  20%, 60% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .4, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-right-bottom .la-panels-right-bottom__side, .la-panels-right-bottom .la-panels-right-bottom__floor { animation: none !important; } }
`

export function PanelsRightBottomIcon({ size = 24, animate, className, ...props }: PanelsRightBottomIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panels-right-bottom-frame-${uid}`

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
      className={`la-panels-right-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${frameId})`}>
        <path className="la-panels-right-bottom__side" d="M15 3v18" />
        <path className="la-panels-right-bottom__floor" d="M3 15h12" />
      </g>
    </svg>
  )
}

export default PanelsRightBottomIcon
