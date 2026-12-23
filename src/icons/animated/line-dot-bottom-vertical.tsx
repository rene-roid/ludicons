import { useId, type SVGProps } from 'react'

export interface LineDotBottomVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bead at the foot of the rod is flung up it to the top, hangs there a moment, and drops back down.
const css = `
.la-line-dot-bottom-vertical__fx-track { opacity: 0; }
.la-line-dot-bottom-vertical:hover .la-line-dot-bottom-vertical__dot, .la-line-dot-bottom-vertical.la-on .la-line-dot-bottom-vertical__dot { animation: la-line-dot-bottom-vertical-dot .95s linear both; }
.la-line-dot-bottom-vertical:hover .la-line-dot-bottom-vertical__fx-track, .la-line-dot-bottom-vertical.la-on .la-line-dot-bottom-vertical__fx-track { animation: la-line-dot-bottom-vertical-track .95s linear both; }
@keyframes la-line-dot-bottom-vertical-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  14% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  46%, 60% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  86%, 100% { transform: none; }
}
@keyframes la-line-dot-bottom-vertical-track {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-line-dot-bottom-vertical .la-line-dot-bottom-vertical__dot, .la-line-dot-bottom-vertical .la-line-dot-bottom-vertical__fx-track { animation: none !important; } }
`

export function LineDotBottomVerticalIcon({ size = 24, animate, className, ...props }: LineDotBottomVerticalIconProps) {
  const maskId = `la-line-dot-bottom-vertical-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-line-dot-bottom-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-line-dot-bottom-vertical__dot" cx="12" cy="18" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d="M12 3v12" />
        <path className="la-line-dot-bottom-vertical__fx-track" d="M12 15v6" />
      </g>
      <circle className="la-line-dot-bottom-vertical__dot" cx="12" cy="18" r="3" />
    </svg>
  )
}

export default LineDotBottomVerticalIcon
