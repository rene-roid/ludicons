import { useId, type SVGProps } from 'react'

export interface AwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Presented: the ribbon tails roll up under the medal from their tips while it crouches, the medal
// puffs up proudly, then the tails drop and unroll like a banner, overshoot, bounce and flutter in the
// breeze as a glint of light sweeps across the medal's face. The roll is a symmetric dash (one dash at
// each end of the ribbon path, which runs down one tail and up the other); the glint is clipped to the
// medal's face.
const css = `
.la-award .la-award__medal { transform-box: view-box; transform-origin: 12px 14px; }
.la-award .la-award__flutter { transform-box: view-box; transform-origin: 12px 13px; }
.la-award .la-award__fx-glint { opacity: 0; }
.la-award:hover .la-award__medal, .la-award.la-on .la-award__medal { animation: la-award-proud 1.2s both; }
.la-award:hover .la-award__drop, .la-award.la-on .la-award__drop { animation: la-award-drop 1.2s both; }
.la-award:hover .la-award__flutter, .la-award.la-on .la-award__flutter { animation: la-award-flutter 1.2s both; }
.la-award:hover .la-award__fx-glint, .la-award.la-on .la-award__fx-glint { animation: la-award-glint 1.2s both; }
@keyframes la-award-proud {
  0% { transform: none; animation-timing-function: ease-out; }
  12% { transform: scale(1.07, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(.95, 1.06); animation-timing-function: ease-in-out; }
  34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { transform: translateY(.5px) scale(1.03, .97); animation-timing-function: ease-in-out; }
  50%, 100% { transform: none; }
}
@keyframes la-award-drop {
  0% { transform: none; stroke-dasharray: 1.05 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  1% { transform: none; stroke-dasharray: .5 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 28% { transform: none; stroke-dasharray: .1 .8; animation-timing-function: cubic-bezier(.55, 0, 1, .5); }
  40% { transform: translateY(.9px); stroke-dasharray: .5 0; animation-timing-function: ease-out; }
  48% { transform: translateY(-.7px); stroke-dasharray: 1.05 0; animation-timing-function: ease-in-out; }
  56% { transform: translateY(.25px); stroke-dasharray: 1.05 0; animation-timing-function: ease-in-out; }
  63%, 100% { transform: none; stroke-dasharray: 1.05 0; }
}
@keyframes la-award-flutter {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  48% { transform: skewX(9deg); animation-timing-function: ease-in-out; }
  58% { transform: skewX(-7deg); animation-timing-function: ease-in-out; }
  68% { transform: skewX(5deg); animation-timing-function: ease-in-out; }
  78% { transform: skewX(-2.5deg); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-award-glint {
  0%, 60% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  62% { opacity: 1; }
  84% { opacity: 1; transform: translate(10px, 10px); }
  86%, 100% { opacity: 0; transform: translate(10px, 10px); }
}
@media (prefers-reduced-motion: reduce) { .la-award .la-award__medal, .la-award .la-award__drop, .la-award .la-award__flutter, .la-award .la-award__fx-glint { animation: none !important; } }
`

export function AwardIcon({ size = 24, animate, className, ...props }: AwardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-award-face-${uid}`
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
      className={`la-award${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="8" r="5" />
        </clipPath>
      </defs>
      <g className="la-award__drop">
        <path className="la-award__flutter" pathLength={1} d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      </g>
      <g className="la-award__medal">
        <circle cx="12" cy="8" r="6" />
        <g clipPath={`url(#${clipId})`}>
          <path className="la-award__fx-glint" strokeWidth={1.5} d="M9.5 .5 3.5 6.5" />
        </g>
      </g>
    </svg>
  )
}

export default AwardIcon
