import type { SVGProps } from 'react'

export interface PhiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ring is threaded: the stem is drawn up out of the ring until only its tip shows, holds a beat, then is driven straight
// down through both walls, dragging the ring down the rod with it, and the ring slides back up to the middle.
const css = `
.la-phi:hover .la-phi__ring, .la-phi.la-on .la-phi__ring { animation: la-phi-drag .95s both; }
.la-phi:hover .la-phi__stem, .la-phi.la-on .la-phi__stem { animation: la-phi-thrust .95s both; }
@keyframes la-phi-thrust {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-phi-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 47% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, 1, .7); }
  55%, 66% { transform: translateY(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-phi .la-phi__ring, .la-phi .la-phi__stem { animation: none !important; } }
`

export function PhiIcon({ size = 24, animate, className, ...props }: PhiIconProps) {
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
      className={`la-phi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-phi__stem" pathLength={1} d="M12 2v20" />
      <circle className="la-phi__ring" cx="12" cy="12" r="7" />
    </svg>
  )
}

export default PhiIcon
