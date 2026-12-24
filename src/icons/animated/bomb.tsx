import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BombIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The fuse is lit: sparks crackle at its tip while the bomb fills up to a solid black with a gleam on its side;
// then the fuse fizzles out and it runs empty again.
const css = `
.la-bomb { overflow: visible; }
.la-bomb .la-bomb__fx-ink, .la-bomb .la-bomb__fx-spark { opacity: 0; }
.la-bomb .la-bomb__fx-spark { transform-box: view-box; transform-origin: 22.35px 1.65px; }
.la-bomb:hover .la-bomb__fx-spark, .la-bomb.la-on .la-bomb__fx-spark { animation: la-bomb-spark 1.1s both; }
.la-bomb:hover .la-bomb__fx-ink, .la-bomb.la-on .la-bomb__fx-ink { animation: la-bomb-ink 1.1s both; }
@keyframes la-bomb-spark {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { opacity: 1; transform: scale(.55) rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.09% { opacity: 1; transform: scale(1.1) rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.27% { opacity: 1; transform: scale(.55) rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.45% { opacity: 1; transform: scale(1.1) rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.55%, 56.36% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  69.09% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  69.55%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-bomb-ink {
  0% { opacity: 0; transform: translateY(18px); animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  39.09%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96.36% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  96.82%, 100% { opacity: 0; transform: translateY(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-bomb .la-bomb__fx-spark, .la-bomb .la-bomb__fx-ink { animation: none !important; } }
`

export function BombIcon({ size = 24, animate, className, ...props }: BombIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const roundId = `la-bomb-round-${uid}`
  const shineId = `la-bomb-shine-${uid}`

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
      className={`la-bomb${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={roundId}>
          <circle cx="11" cy="13" r="9" />
        </clipPath>
        <mask id={shineId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" d="M6 13a5 5 0 0 1 5-5" />
        </mask>
      </defs>
      <g mask={`url(#${shineId})`}>
        <g clipPath={`url(#${roundId})`}>
          <path className="la-bomb__fx-ink" fill="currentColor" stroke="none" d="M1 4h20v18H1z" />
        </g>
      </g>
      <circle cx="11" cy="13" r="9" />
      <path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" />
      <path d="m22 2-1.5 1.5" />
      <path className="la-bomb__fx-spark" strokeWidth={1.6} d="M21.8-.6l-.6-1.7M23.6.4l1.3-1.3M24.6 2.2l1.7.6" />
    </svg>
  )
}

export default BombIcon
