import { useId, type SVGProps } from 'react'

export interface ShieldHouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The home alarm arms itself: the house thumps down and protective waves spread out from it across the whole shield,
// whose rim flares as they reach it.
const css = `
.la-shield-house .la-shield-house__fx-wave-a { opacity: 0; transform-box: view-box; transform-origin: 18px 18px; }
.la-shield-house .la-shield-house__fx-wave-b { opacity: 0; transform-box: view-box; transform-origin: 18px 18px; }
.la-shield-house:hover .la-shield-house__house, .la-shield-house.la-on .la-shield-house__house { animation: la-shield-house-house 1.1s both; }
.la-shield-house:hover .la-shield-house__fx-wave-a, .la-shield-house.la-on .la-shield-house__fx-wave-a { animation: la-shield-house-fx-wave-a 1.1s both; }
.la-shield-house:hover .la-shield-house__fx-wave-b, .la-shield-house.la-on .la-shield-house__fx-wave-b { animation: la-shield-house-fx-wave-b 1.1s both; }
.la-shield-house:hover .la-shield-house__rim, .la-shield-house.la-on .la-shield-house__rim { animation: la-shield-house-rim 1.1s both; }
@keyframes la-shield-house-house {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 21% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 100% { transform: none; }
}
@keyframes la-shield-house-fx-wave-a {
  0% { opacity: 0; transform: scale(7); stroke-width: .286; animation-timing-function: steps(1, end); }
  29% { opacity: 1; transform: scale(7); stroke-width: .286; animation-timing-function: linear; }
  32.88% { opacity: 1; transform: scale(9.843); stroke-width: .203; animation-timing-function: linear; }
  36.75% { opacity: 1; transform: scale(12.415); stroke-width: .161; animation-timing-function: linear; }
  40.63% { opacity: 1; transform: scale(14.703); stroke-width: .136; animation-timing-function: linear; }
  44.5% { opacity: 1; transform: scale(16.691); stroke-width: .12; animation-timing-function: linear; }
  48.38% { opacity: 1; transform: scale(18.358); stroke-width: .109; animation-timing-function: linear; }
  52.25% { opacity: 1; transform: scale(19.674); stroke-width: .102; animation-timing-function: linear; }
  56.13% { opacity: 1; transform: scale(20.592); stroke-width: .097; animation-timing-function: linear; }
  60% { opacity: 1; transform: scale(21); stroke-width: .095; animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; transform: scale(21); stroke-width: .095; }
}
@keyframes la-shield-house-fx-wave-b {
  0% { opacity: 0; transform: scale(7); stroke-width: .286; animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: scale(7); stroke-width: .286; animation-timing-function: linear; }
  46.88% { opacity: 1; transform: scale(9.843); stroke-width: .203; animation-timing-function: linear; }
  50.75% { opacity: 1; transform: scale(12.415); stroke-width: .161; animation-timing-function: linear; }
  54.63% { opacity: 1; transform: scale(14.703); stroke-width: .136; animation-timing-function: linear; }
  58.5% { opacity: 1; transform: scale(16.691); stroke-width: .12; animation-timing-function: linear; }
  62.38% { opacity: 1; transform: scale(18.358); stroke-width: .109; animation-timing-function: linear; }
  66.25% { opacity: 1; transform: scale(19.674); stroke-width: .102; animation-timing-function: linear; }
  70.13% { opacity: 1; transform: scale(20.592); stroke-width: .097; animation-timing-function: linear; }
  74% { opacity: 1; transform: scale(21); stroke-width: .095; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: scale(21); stroke-width: .095; }
}
@keyframes la-shield-house-rim {
  0%, 52% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 66% { stroke-width: 3.3; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-house .la-shield-house__house, .la-shield-house .la-shield-house__fx-wave-a, .la-shield-house .la-shield-house__fx-wave-b, .la-shield-house .la-shield-house__rim { animation: none !important; } }
`

export function ShieldHouseIcon({ size = 24, animate, className, ...props }: ShieldHouseIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-house-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-shield-house-clip-${id})`}>
        <circle className="la-shield-house__fx-wave-a" cx="18" cy="18" r="1" />
        <circle className="la-shield-house__fx-wave-b" cx="18" cy="18" r="1" />
      </g>
      <path className="la-shield-house__rim" d="M20 10.418V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 4.602 2.67 7.1 6.037 8.603" />
      <g className="la-shield-house__house">
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        <path d="M18 22v-3" />
      </g>
    </svg>
  )
}

export default ShieldHouseIcon
