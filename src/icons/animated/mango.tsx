import { useId, type SVGProps } from 'react'

export interface MangoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ripe and scored: the colour spreads from the stem until the fruit is solid, a knife scores the flesh into cubes,
// and the colour draws back up into the stem.
const css = `
.la-mango .la-mango__fx-ripe { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-mango .la-mango__fx-cut-1, .la-mango .la-mango__fx-cut-2, .la-mango .la-mango__fx-cut-3, .la-mango .la-mango__fx-cut-4 { opacity: 0; }
.la-mango:hover .la-mango__fx-ripe, .la-mango.la-on .la-mango__fx-ripe { animation: la-mango-ripe 1.1s both; }
.la-mango:hover .la-mango__fx-cut-1, .la-mango.la-on .la-mango__fx-cut-1 { animation: la-mango-cut-1 1.1s both; }
.la-mango:hover .la-mango__fx-cut-2, .la-mango.la-on .la-mango__fx-cut-2 { animation: la-mango-cut-2 1.1s both; }
.la-mango:hover .la-mango__fx-cut-3, .la-mango.la-on .la-mango__fx-cut-3 { animation: la-mango-cut-3 1.1s both; }
.la-mango:hover .la-mango__fx-cut-4, .la-mango.la-on .la-mango__fx-cut-4 { animation: la-mango-cut-4 1.1s both; }
@keyframes la-mango-ripe {
  0% { opacity: 0; transform: scale(.08); animation-timing-function: steps(1, end); }
  1.36% { opacity: 1; transform: scale(.08); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.55%, 65.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.45% { opacity: 1; transform: scale(.08); animation-timing-function: steps(1, end); }
  95.55%, 100% { opacity: 0; transform: scale(.08); }
}
@keyframes la-mango-cut-1 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  26.36% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.45%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-2 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  31.82% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.91%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-3 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  37.27% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-4 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  42.73% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.82%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-mango .la-mango__fx-ripe, .la-mango .la-mango__fx-cut-1, .la-mango .la-mango__fx-cut-2, .la-mango .la-mango__fx-cut-3, .la-mango .la-mango__fx-cut-4 { animation: none !important; } }
`

export function MangoIcon({ size = 24, animate, className, ...props }: MangoIconProps) {
  const id = `la-mango-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mango${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-skin`}>
          <path d="M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z" />
        </clipPath>
        <mask id={`${id}-cuts`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.6}>
            <path className="la-mango__fx-cut-1" pathLength={1} d="M20.2 1.4 1.8 19.8" />
            <path className="la-mango__fx-cut-2" pathLength={1} d="M23.8 5 5.4 23.4" />
            <path className="la-mango__fx-cut-3" pathLength={1} d="m5.4 1.4 18.4 18.4" />
            <path className="la-mango__fx-cut-4" pathLength={1} d="m1.8 5 18.4 18.4" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-cuts)`}>
        <g clipPath={`url(#${id}-skin)`}>
          <circle className="la-mango__fx-ripe" cx="17" cy="6" r="21" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="m17 6 3-3" />
      <path d="M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z" />
    </svg>
  )
}

export default MangoIcon
