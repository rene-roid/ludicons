import { type SVGProps, useId } from 'react'

export interface FunnelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filtered: dark liquid is poured in at the top, runs down through the cone until the funnel is full, and drains away
// out of its foot.
const css = `
.la-funnel .la-funnel__fx-ink { opacity: 0; }
.la-funnel:hover .la-funnel__fx-ink, .la-funnel.la-on .la-funnel__fx-ink { animation: la-funnel-ink 0.95s both; }
@keyframes la-funnel-ink {
  0% { opacity: 0; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40%, 54.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93.68% { opacity: 1; transform: translateY(20px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translateY(20px); }
}
@media (prefers-reduced-motion: reduce) { .la-funnel .la-funnel__fx-ink { animation: none !important; } }
`

export function FunnelIcon({ size = 24, animate, className, ...props }: FunnelIconProps) {
  const id = `la-funnel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-funnel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cone`}>
          <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-cone)`}>
        <path className="la-funnel__fx-ink" fill="currentColor" stroke="none" d="M0 2.5h24V22H0z" />
      </g>
      <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
    </svg>
  )
}

export default FunnelIcon
