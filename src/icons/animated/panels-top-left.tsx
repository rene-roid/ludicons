import { type SVGProps, useId } from 'react'

export interface PanelsTopLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Layout rebuilt: the sidebar slides shut against the left wall and the header up against the top edge, so the window is one empty pane;
// then the header drops back in, and the sidebar slides out under it.
// The clip keeps both dividers inside the frame's corners.
const css = `
.la-panels-top-left:hover .la-panels-top-left__header, .la-panels-top-left.la-on .la-panels-top-left__header { animation: la-panels-top-left-header 1s both; }
.la-panels-top-left:hover .la-panels-top-left__side, .la-panels-top-left.la-on .la-panels-top-left__side { animation: la-panels-top-left-side 1s both; }
@keyframes la-panels-top-left-header {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  36%, 42% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.2, .4, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-panels-top-left-side {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  20%, 60% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .4, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-top-left .la-panels-top-left__header, .la-panels-top-left .la-panels-top-left__side { animation: none !important; } }
`

export function PanelsTopLeftIcon({ size = 24, animate, className, ...props }: PanelsTopLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panels-top-left-frame-${uid}`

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
      className={`la-panels-top-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panels-top-left__header" d="M3 9h18" />
        <path className="la-panels-top-left__side" d="M9 21V9" />
      </g>
    </svg>
  )
}

export default PanelsTopLeftIcon
