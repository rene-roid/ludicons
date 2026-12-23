import { useId, type SVGProps } from 'react'

export interface HandMetalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rock on: the horns fold into the fist, shoot up into the metal sign, and the hand headbangs, thrown back slowly
// and slammed forward hard, twice. The raised fingers are __fx stand-ins behind clips, so they slide out of the fist.
const css = `
.la-hand-metal .la-hand-metal__hand { transform-box: view-box; transform-origin: 11px 21px; }
.la-hand-metal .la-hand-metal__fx-palm, .la-hand-metal .la-hand-metal__fx-index, .la-hand-metal .la-hand-metal__fx-pinky { opacity: 0; }
.la-hand-metal:hover .la-hand-metal__hand, .la-hand-metal.la-on .la-hand-metal__hand { animation: la-hand-metal-bang 1.25s both; }
.la-hand-metal:hover .la-hand-metal__real, .la-hand-metal.la-on .la-hand-metal__real { animation: la-hand-metal-hide 1.25s steps(1, end) both; }
.la-hand-metal:hover .la-hand-metal__fx-palm, .la-hand-metal.la-on .la-hand-metal__fx-palm { animation: la-hand-metal-show 1.25s steps(1, end) both; }
.la-hand-metal:hover .la-hand-metal__fx-index, .la-hand-metal.la-on .la-hand-metal__fx-index { animation: la-hand-metal-show 1.25s steps(1, end) both; }
.la-hand-metal:hover .la-hand-metal__fx-pinky, .la-hand-metal.la-on .la-hand-metal__fx-pinky { animation: la-hand-metal-show 1.25s steps(1, end) both; }
.la-hand-metal:hover .la-hand-metal__horns, .la-hand-metal.la-on .la-hand-metal__horns { animation: la-hand-metal-shoot 1.25s both; }
@keyframes la-hand-metal-bang {
  0%, 19% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: translateX(2px) rotate(-17deg); animation-timing-function: ease-in-out; }
  38% { transform: translateX(2px) rotate(-18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 50% { transform: translateX(-2.4px) rotate(12deg); animation-timing-function: ease-in-out; }
  66% { transform: translateX(1.8px) rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 78% { transform: translateX(-2.4px) rotate(12deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-hand-metal-hide {
  0% { opacity: 1; }
  .5% { opacity: 0; }
  99.9%, 100% { opacity: 1; }
}
@keyframes la-hand-metal-show {
  0% { opacity: 0; }
  .5% { opacity: 1; }
  99.9%, 100% { opacity: 0; }
}
@keyframes la-hand-metal-shoot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 19% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-metal .la-hand-metal__hand, .la-hand-metal .la-hand-metal__real, .la-hand-metal .la-hand-metal__fx-palm, .la-hand-metal .la-hand-metal__fx-index, .la-hand-metal .la-hand-metal__fx-pinky, .la-hand-metal .la-hand-metal__horns { animation: none !important; } }
`

export function HandMetalIcon({ size = 24, animate, className, ...props }: HandMetalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-hand-metal-clip-${uid}`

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
      className={`la-hand-metal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <path d="M0 0h8v15H0zM8 0h5v11.5H8zM17 0h7v13h-7z" />
        </clipPath>
      </defs>
      <g className="la-hand-metal__hand">
        <path d="M18 12.5V10a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1.4" />
        <path d="M14 11V9a2 2 0 1 0-4 0v2" />
        <g className="la-hand-metal__real">
          <path d="M10 10.5V5a2 2 0 1 0-4 0v9" />
          <path d="m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5" />
        </g>
        <path className="la-hand-metal__fx-palm" d="m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V12.5" />
        <g clipPath={`url(#${clipId})`}>
          <g className="la-hand-metal__horns">
            <path className="la-hand-metal__fx-index" d="M10 10.5V5a2 2 0 1 0-4 0v9" />
            <path className="la-hand-metal__fx-pinky" d="M22 13V7a2 2 0 1 0-4 0v5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default HandMetalIcon
