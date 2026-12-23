import type { SVGProps } from 'react'

export interface BriefcaseBusinessIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The case is set down with a thud, the latch springs and the flap flies up, then it is snapped shut again
// and the case dips under the hand.
const css = `
.la-briefcase-business .la-briefcase-business__swing { transform-box: view-box; transform-origin: 12px 11px; }
.la-briefcase-business:hover .la-briefcase-business__swing, .la-briefcase-business.la-on .la-briefcase-business__swing { animation: la-briefcase-business-swing 1.1s both; }
.la-briefcase-business:hover .la-briefcase-business__flap, .la-briefcase-business.la-on .la-briefcase-business__flap { animation: la-briefcase-business-flap 1.1s both; }
@keyframes la-briefcase-business-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 19% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 32% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-briefcase-business-flap {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 52% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-business .la-briefcase-business__swing, .la-briefcase-business .la-briefcase-business__flap { animation: none !important; } }
`

export function BriefcaseBusinessIcon({ size = 24, animate, className, ...props }: BriefcaseBusinessIconProps) {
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
      className={`la-briefcase-business${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase-business__swing">
        <g className="la-briefcase-business__flap">
          <path d="M12 12h.01" />
          <path d="M22 13a18.15 18.15 0 0 1-20 0" />
        </g>
        <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseBusinessIcon
