import { type SVGProps, useId } from 'react'

export interface FootballHelmetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In team colours: the shell is painted from the face back, leaving a white stripe over the top, the ear hole and the
// mask bare; it holds for a beat, and the colour runs off at the back.
const css = `
.la-football-helmet .la-football-helmet__fx-ink, .la-football-helmet .la-football-helmet__fx-cover { opacity: 0; }
.la-football-helmet:hover .la-football-helmet__fx-ink, .la-football-helmet.la-on .la-football-helmet__fx-ink, .la-football-helmet:hover .la-football-helmet__fx-cover, .la-football-helmet.la-on .la-football-helmet__fx-cover { animation: la-football-helmet-ink 1s both; }
@keyframes la-football-helmet-ink {
  0% { opacity: 0; transform: translateX(26px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateX(26px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94% { opacity: 1; transform: translateX(-26px); animation-timing-function: steps(1, end); }
  94.2%, 100% { opacity: 0; transform: translateX(-26px); }
}
@media (prefers-reduced-motion: reduce) { .la-football-helmet .la-football-helmet__fx-ink, .la-football-helmet .la-football-helmet__fx-cover { animation: none !important; } }
`

export function FootballHelmetIcon({ size = 24, animate, className, ...props }: FootballHelmetIconProps) {
  const id = `la-football-helmet-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-football-helmet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shell`}>
          <path d="M11 13a3 3 0 0 1 3-3h6.577c.632 0 1.107-.582.906-1.181A10 10 0 1 0 4.797 18.936 3.63 3.63 0 0 0 11 16.368z" />
        </clipPath>
        <mask id={`${id}-trim`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.8} d="M4.6 12.2A7.6 7.6 0 0 1 18.6 7.6" />
          <path stroke="#000" strokeWidth={2.6} d="M7 14h.01" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-football-helmet__fx-cover" fill="#000" stroke="none" d="M2 0h20l3 24H-1z" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-shell)`}>
        <g mask={`url(#${id}-trim)`}>
          <path className="la-football-helmet__fx-ink" fill="currentColor" stroke="none" d="M2 0h20l3 24H-1z" />
        </g>
      </g>
      <path d="M11 13a3 3 0 0 1 3-3h6.577c.632 0 1.107-.582.906-1.181A10 10 0 1 0 4.797 18.936 3.63 3.63 0 0 0 11 16.368z" />
      <path d="M11 14h9a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2 5 5 0 0 1-5-5v-3" />
      <path d="M22 18H10.7" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M7 14h.01" />
      </g>
    </svg>
  )
}

export default FootballHelmetIcon
