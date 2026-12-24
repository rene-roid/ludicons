import { type SVGProps, useId } from 'react'

export interface FunnelXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filter cleared: the X draws back into its corners as the funnel fills with dark liquid; it is struck again with two
// strokes, and the liquid drains away out of the foot.
const css = `
.la-funnel-x .la-funnel-x__fx-ink { opacity: 0; }
.la-funnel-x:hover .la-funnel-x__fx-ink, .la-funnel-x.la-on .la-funnel-x__fx-ink { animation: la-funnel-x-ink 0.95s both; }
.la-funnel-x:hover .la-funnel-x__cut-1, .la-funnel-x.la-on .la-funnel-x__cut-1 { animation: la-funnel-x-cut-1 0.95s both; }
.la-funnel-x:hover .la-funnel-x__cut-2, .la-funnel-x.la-on .la-funnel-x__cut-2 { animation: la-funnel-x-cut-2 0.95s both; }
@keyframes la-funnel-x-ink {
  0% { opacity: 0; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40%, 54.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93.68% { opacity: 1; transform: translateY(20px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translateY(20px); }
}
@keyframes la-funnel-x-cut-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.89%, 37.89% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50.53%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-funnel-x-cut-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.11%, 49.47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  62.11%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-funnel-x .la-funnel-x__fx-ink, .la-funnel-x .la-funnel-x__cut-1, .la-funnel-x .la-funnel-x__cut-2 { animation: none !important; } }
`

export function FunnelXIcon({ size = 24, animate, className, ...props }: FunnelXIconProps) {
  const id = `la-funnel-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-funnel-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cone`}>
          <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
        </clipPath>
        <mask id={`${id}-bite`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="19" cy="6" r="6.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-bite)`}>
        <g clipPath={`url(#${id}-cone)`}>
          <path className="la-funnel-x__fx-ink" fill="currentColor" stroke="none" d="M0 2.5h24V22H0z" />
        </g>
      </g>
      <path d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473" />
      <path className="la-funnel-x__cut-1" pathLength={1} d="m16.5 3.5 5 5" />
      <path className="la-funnel-x__cut-2" pathLength={1} d="m21.5 3.5-5 5" />
    </svg>
  )
}

export default FunnelXIcon
