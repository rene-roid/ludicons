import { useId, type SVGProps } from 'react'

export interface ChocolateBarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snap: the top row of squares cracks off at the groove, tips up and is carried away, and the next row is pushed
// up out of the wrapper to take its place. The bar is clipped at the wrapper edge, so it slides out from inside.
const css = `
.la-chocolate-bar { overflow: visible; }
.la-chocolate-bar .la-chocolate-bar__fx-row { opacity: 0; transform-box: view-box; transform-origin: 7px 7px; }
.la-chocolate-bar:hover .la-chocolate-bar__bar, .la-chocolate-bar.la-on .la-chocolate-bar__bar { animation: la-chocolate-bar-push 1.05s both; }
.la-chocolate-bar:hover .la-chocolate-bar__fx-row, .la-chocolate-bar.la-on .la-chocolate-bar__fx-row { animation: la-chocolate-bar-snap 1.05s both; }
@keyframes la-chocolate-bar-push {
  0%, 11.9% { transform: none; animation-timing-function: steps(1, end); }
  12% { transform: translateY(5px); animation-timing-function: linear; }
  52% { transform: translateY(5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chocolate-bar-snap {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: translateY(-1.6px) rotate(-16deg); animation-timing-function: linear; }
  36% { opacity: 1; transform: translateY(-1.6px) rotate(-16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 0; transform: translate(2px, -9px) rotate(-26deg); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chocolate-bar .la-chocolate-bar__bar, .la-chocolate-bar .la-chocolate-bar__fx-row { animation: none !important; } }
`

export function ChocolateBarIcon({ size = 24, animate, className, ...props }: ChocolateBarIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-chocolate-bar-clip-${uid}`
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
      className={`la-chocolate-bar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="-2" width="24" height="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-chocolate-bar__bar">
          <path d="M12 2v10" />
          <path d="M17 12V4.4a.4.4 0 0 0-.4-.4A1.6 1.6 0 0 1 15 2.4a.4.4 0 0 0-.4-.4H9a2 2 0 0 0-2 2v8" />
          <path d="M7 7h10" />
        </g>
      </g>
      <path d="M5 14a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1 2 2 0 0 1-.9-.203l-1.2-.594a2 2 0 0 0-1.8 0l-1.2.594a2 2 0 0 1-1.8 0l-1.2-.594a2 2 0 0 0-1.8 0l-1.2.594a2 2 0 0 1-.9.198A1 1 0 0 1 5 16z" />
      <path d="M7 16.748V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3.252" />
      {/* the row that breaks off */}
      <path className="la-chocolate-bar__fx-row" d="M7 7V4a2 2 0 0 1 2-2h5.6a.4.4 0 0 1 .4.4A1.6 1.6 0 0 0 16.6 4a.4.4 0 0 1 .4.4V7zM12 2v5" />
    </svg>
  )
}

export default ChocolateBarIcon
