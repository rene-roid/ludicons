import { type SVGProps, useId } from 'react'

export interface FunnelPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filter added: the plus makes a quarter turn as dark liquid is poured in at the top; it runs down until the funnel
// is full, and drains away out of its foot.
const css = `
.la-funnel-plus .la-funnel-plus__fx-ink { opacity: 0; }
.la-funnel-plus .la-funnel-plus__plus { transform-box: view-box; transform-origin: 19px 6px; }
.la-funnel-plus:hover .la-funnel-plus__fx-ink, .la-funnel-plus.la-on .la-funnel-plus__fx-ink { animation: la-funnel-plus-ink 0.95s both; }
.la-funnel-plus:hover .la-funnel-plus__plus, .la-funnel-plus.la-on .la-funnel-plus__plus { animation: la-funnel-plus-plus 0.95s both; }
@keyframes la-funnel-plus-ink {
  0% { opacity: 0; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40%, 54.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93.68% { opacity: 1; transform: translateY(20px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translateY(20px); }
}
@keyframes la-funnel-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.74% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54.74% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  54.95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-funnel-plus .la-funnel-plus__fx-ink, .la-funnel-plus .la-funnel-plus__plus { animation: none !important; } }
`

export function FunnelPlusIcon({ size = 24, animate, className, ...props }: FunnelPlusIconProps) {
  const id = `la-funnel-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-funnel-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
          <path className="la-funnel-plus__fx-ink" fill="currentColor" stroke="none" d="M0 2.5h24V22H0z" />
        </g>
      </g>
      <path d="M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348" />
      <g className="la-funnel-plus__plus">
        <path d="M16 6h6" />
        <path d="M19 3v6" />
      </g>
    </svg>
  )
}

export default FunnelPlusIcon
