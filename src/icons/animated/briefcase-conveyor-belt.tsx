import { useId, type SVGProps } from 'react'

export interface BriefcaseConveyorBeltIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Baggage belt: the belt jerks into motion and the case rocks back on its rear edge; the rollers run past under it
// for two rollers' worth (fading out round the far end and in at the near one, a static mask does the fading), the
// belt stops dead and the case pitches forward onto its front edge, then drops back flat with a thud.
const css = `
.la-briefcase-conveyor-belt__back { transform-box: view-box; transform-origin: 4px 16px; }
.la-briefcase-conveyor-belt__fwd { transform-box: view-box; transform-origin: 20px 16px; }
.la-briefcase-conveyor-belt__land { transform-box: view-box; transform-origin: 12px 16px; }
.la-briefcase-conveyor-belt__fx-roller { opacity: 0; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__back, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__back { animation: la-briefcase-conveyor-belt-back 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__fwd, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__fwd { animation: la-briefcase-conveyor-belt-fwd 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__land, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__land { animation: la-briefcase-conveyor-belt-land 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__rollers, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__rollers { animation: la-briefcase-conveyor-belt-run 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__fx-roller, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__fx-roller { animation: la-briefcase-conveyor-belt-show 1.2s steps(1, end) both; }
@keyframes la-briefcase-conveyor-belt-run {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  31% { transform: translateX(-4px); animation-timing-function: steps(1, end); }
  31.1% { transform: none; animation-timing-function: cubic-bezier(0, 0, .35, 1); }
  56% { transform: translateX(-4px); animation-timing-function: steps(1, end); }
  56.1%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-show {
  0% { opacity: 0; }
  10% { opacity: 1; }
  56.1%, 100% { opacity: 0; }
}
@keyframes la-briefcase-conveyor-belt-back {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  36%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-fwd {
  0%, 52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-land {
  0%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { transform: scale(1.04, .9); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__back, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__fwd, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__land, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__rollers, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__fx-roller { animation: none !important; } }
`

export function BriefcaseConveyorBeltIcon({ size = 24, animate, className, ...props }: BriefcaseConveyorBeltIconProps) {
  const id = `la-briefcase-conveyor-belt-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-briefcase-conveyor-belt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the rollers fade out past the belt's ends, so they can run past without being sliced */}
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="0">
          <stop offset=".11" stopColor="#fff" stopOpacity="0" />
          <stop offset=".21" stopColor="#fff" />
          <stop offset=".79" stopColor="#fff" />
          <stop offset=".89" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill={`url(#${id}-g)`} stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <g className="la-briefcase-conveyor-belt__rollers">
          <path d="M6 20v2" />
          <path d="M10 20v2" />
          <path d="M14 20v2" />
          <path d="M18 20v2" />
          <path className="la-briefcase-conveyor-belt__fx-roller" d="M22 20v2" />
        </g>
      </g>
      <path d="M21 20H3" />
      <g className="la-briefcase-conveyor-belt__land">
        <g className="la-briefcase-conveyor-belt__fwd">
          <g className="la-briefcase-conveyor-belt__back">
            <path d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
            <rect x="4" y="6" width="16" height="10" rx="2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseConveyorBeltIcon
