import { type SVGProps, useId } from 'react'

export interface VoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Your vote counts: the ballot is dropped through the slot, and the results come in out of it: three bars race up,
// the middle one overtakes and wins a star. They sink back, the next ballot comes up blank and gets its tick.
const css = `
.la-vote .la-vote__fx-bars { opacity: 0; }
.la-vote .la-vote__fx-star { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-vote:hover .la-vote__ballot, .la-vote.la-on .la-vote__ballot { animation: la-vote-cast 1.2s both; }
.la-vote:hover .la-vote__tick, .la-vote.la-on .la-vote__tick { animation: la-vote-tick 1.2s both; }
.la-vote:hover .la-vote__slot, .la-vote.la-on .la-vote__slot { animation: la-vote-thump 1.2s both; }
.la-vote:hover .la-vote__fx-bars-1, .la-vote.la-on .la-vote__fx-bars-1 { animation: la-vote-bar-1 1.2s both; }
.la-vote:hover .la-vote__fx-bars-2, .la-vote.la-on .la-vote__fx-bars-2 { animation: la-vote-bar-2 1.2s both; }
.la-vote:hover .la-vote__fx-bars-3, .la-vote.la-on .la-vote__fx-bars-3 { animation: la-vote-bar-3 1.2s both; }
.la-vote:hover .la-vote__fx-bars, .la-vote.la-on .la-vote__fx-bars { animation: la-vote-bars-show 1.2s both; }
.la-vote:hover .la-vote__fx-star, .la-vote.la-on .la-vote__fx-star { animation: la-vote-win 1.2s both; }
@keyframes la-vote-cast {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.83% { transform: translate(0px, 17px); animation-timing-function: linear; }
  79.17% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-vote-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  86.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.33%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-vote-thump {
  0% { transform: none; animation-timing-function: linear; }
  17.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 100% { transform: none; }
}
@keyframes la-vote-bar-1 {
  0% { transform: none; animation-timing-function: linear; }
  22.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: translate(0px, -4.5px); animation-timing-function: linear; }
  40% { transform: translate(0px, -4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: translate(0px, -6px); animation-timing-function: linear; }
  70.83% { transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17%, 100% { transform: none; }
}
@keyframes la-vote-bar-2 {
  0% { transform: none; animation-timing-function: linear; }
  22.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: translate(0px, -2.5px); animation-timing-function: linear; }
  36.67% { transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: translate(0px, -11px); animation-timing-function: linear; }
  70.83% { transform: translate(0px, -11px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17%, 100% { transform: none; }
}
@keyframes la-vote-bar-3 {
  0% { transform: none; animation-timing-function: linear; }
  22.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: translate(0px, -7px); animation-timing-function: linear; }
  40% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: translate(0px, -8px); animation-timing-function: linear; }
  70.83% { transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17%, 100% { transform: none; }
}
@keyframes la-vote-bars-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.33% { opacity: 1; animation-timing-function: steps(1, end); }
  79.33%, 100% { opacity: 0; }
}
@keyframes la-vote-win {
  0% { opacity: 0; transform: translate(12px, 4.4px) scale(.3); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translate(12px, 4.4px) rotate(-70deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; transform: translate(12px, 4.4px); animation-timing-function: linear; }
  70.83% { opacity: 1; transform: translate(12px, 4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67%, 100% { opacity: 0; transform: translate(12px, 4.4px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-vote .la-vote__ballot, .la-vote .la-vote__tick, .la-vote .la-vote__slot, .la-vote .la-vote__fx-bars-1, .la-vote .la-vote__fx-bars-2, .la-vote .la-vote__fx-bars-3, .la-vote .la-vote__fx-bars, .la-vote .la-vote__fx-star { animation: none !important; } }
`

export function VoteIcon({ size = 24, animate, className, ...props }: VoteIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-vote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-vote-above-${uid}`}>
          <path d="M0-4h24v23H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-vote-above-${uid})`}>
        <g className="la-vote__ballot">
          <path className="la-vote__tick" pathLength={1} d="m9 12 2 2 4-4" />
          <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z" />
        </g>
        <g className="la-vote__fx-bars" fill="currentColor" stroke="none">
          <path className="la-vote__fx-bars-1" d="M3.4 20h4.8v14H3.4z" />
          <path className="la-vote__fx-bars-2" d="M9.6 20h4.8v14H9.6z" />
          <path className="la-vote__fx-bars-3" d="M15.8 20h4.8v14h-4.8z" />
        </g>
      </g>
      <path className="la-vote__fx-star" fill="currentColor" strokeWidth={.8} d="M0-3.3.95-1.2 3.2-.95 1.5.55 2 2.8 0 1.65-2 2.8-1.5.55-3.2-.95-.95-1.2z" />
      <path className="la-vote__slot" d="M22 19H2" />
    </svg>
  )
}

export default VoteIcon
