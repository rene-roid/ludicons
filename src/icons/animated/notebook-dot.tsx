import { useId, type SVGProps } from 'react'

export interface NotebookDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new note: the ribbon is rolled up into the dot, which closes solid and swells as it takes it in; it stands
// out for a beat, lets the ribbon down again and opens.
const css = `
.la-notebook-dot .la-notebook-dot__dot { transform-box: view-box; transform-origin: 18px 5px; }
.la-notebook-dot .la-notebook-dot__hole { transform-box: view-box; transform-origin: 18px 5px; }
.la-notebook-dot .la-notebook-dot__fx-ink { opacity: 0; }
.la-notebook-dot:hover .la-notebook-dot__ribbon, .la-notebook-dot.la-on .la-notebook-dot__ribbon { animation: la-notebook-dot-ribbon 1.1s both; }
.la-notebook-dot:hover .la-notebook-dot__dot, .la-notebook-dot.la-on .la-notebook-dot__dot { animation: la-notebook-dot-dot 1.1s both; }
.la-notebook-dot:hover .la-notebook-dot__hole, .la-notebook-dot.la-on .la-notebook-dot__hole { animation: la-notebook-dot-hole 1.1s both; }
.la-notebook-dot:hover .la-notebook-dot__fx-ink, .la-notebook-dot.la-on .la-notebook-dot__fx-ink { animation: la-notebook-dot-show 1.1s both; }
@keyframes la-notebook-dot-ribbon {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  26.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  80%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notebook-dot-dot {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 50% { transform: scale(1.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-notebook-dot-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-notebook-dot-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-dot .la-notebook-dot__ribbon, .la-notebook-dot .la-notebook-dot__dot, .la-notebook-dot .la-notebook-dot__hole, .la-notebook-dot .la-notebook-dot__fx-ink { animation: none !important; } }
`

export function NotebookDotIcon({ size = 24, animate, className, ...props }: NotebookDotIconProps) {
  const id = `la-notebook-dot-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notebook-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <circle className="la-notebook-dot__hole" cx="18" cy="5" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-notebook-dot__ribbon" pathLength={1} d="M16 11.75V22" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <path d="M2 6h4" />
      <path d="M20 11.75V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5.65" />
      <g className="la-notebook-dot__dot">
        <circle cx="18" cy="5" r="3" />
        <g mask={`url(#${id}-open)`}>
          <circle className="la-notebook-dot__fx-ink" cx="18" cy="5" r="3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default NotebookDotIcon
