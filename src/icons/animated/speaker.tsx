import { type SVGProps, useId } from 'react'

export interface SpeakerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boom, tss, boom-boom, tss: on every boom the woofer punches out of the box solid, with its middle showing through, and
// blows a wave out of each side; the tweeter ticks in between.
const css = `
.la-speaker { overflow: visible; }
.la-speaker .la-speaker__woofer { transform-box: view-box; transform-origin: 12px 14px; }
.la-speaker .la-speaker__tweeter { transform-box: view-box; transform-origin: 12px 6px; }
.la-speaker .la-speaker__fx-left, .la-speaker .la-speaker__fx-right, .la-speaker .la-speaker__fx-hole { opacity: 0; }
.la-speaker .la-speaker__fx-hole { opacity: 0; }
.la-speaker:hover .la-speaker__woofer, .la-speaker.la-on .la-speaker__woofer { animation: la-speaker-woofer 1.15s both; }
.la-speaker:hover .la-speaker__cone, .la-speaker.la-on .la-speaker__cone { animation: la-speaker-cone 1.15s both; }
.la-speaker:hover .la-speaker__cap, .la-speaker.la-on .la-speaker__cap { animation: la-speaker-cap 1.15s both; }
.la-speaker:hover .la-speaker__fx-hole, .la-speaker.la-on .la-speaker__fx-hole { animation: la-speaker-hole 1.15s both; }
.la-speaker:hover .la-speaker__tweeter, .la-speaker.la-on .la-speaker__tweeter { animation: la-speaker-tweeter 1.15s both; }
.la-speaker:hover .la-speaker__fx-left, .la-speaker.la-on .la-speaker__fx-left { animation: la-speaker-left 1.15s both; }
.la-speaker:hover .la-speaker__fx-right, .la-speaker.la-on .la-speaker__fx-right { animation: la-speaker-right 1.15s both; }
@keyframes la-speaker-woofer {
  0% { transform: none; stroke-width: 2px; }
  7.8% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.7% { transform: scale(1.35); stroke-width: 1.48px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.1% { transform: none; stroke-width: 2px; }
  34.8% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.7% { transform: scale(1.2); stroke-width: 1.67px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.8% { transform: none; stroke-width: 2px; }
  48.7% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.6% { transform: scale(1.5); stroke-width: 1.33px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-speaker-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  7.8% { fill: currentColor; animation-timing-function: steps(1, end); }
  71.3% { fill: transparent; }
  100% { fill: transparent; }
}
@keyframes la-speaker-cap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.8% { opacity: 0; animation-timing-function: steps(1, end); }
  71.3% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-speaker-hole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.8% { opacity: 1; animation-timing-function: steps(1, end); }
  71.3% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-speaker-tweeter {
  0% { transform: none; }
  24.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.8% { transform: scale(1.7); animation-timing-function: steps(1, end); }
  33.9% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.1% { transform: none; }
  77.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.9% { transform: scale(1.7); animation-timing-function: steps(1, end); }
  87% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-speaker-left {
  0% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translateX(-2.6px); animation-timing-function: steps(1, end); }
  29.6% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  37.4% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.4% { opacity: 1; transform: translateX(-2.6px); animation-timing-function: steps(1, end); }
  50% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  51.3% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.3% { opacity: 1; transform: translateX(-2.6px); animation-timing-function: steps(1, end); }
  73.9% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateX(0px); }
}
@keyframes la-speaker-right {
  0% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translateX(2.6px); animation-timing-function: steps(1, end); }
  29.6% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  37.4% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.4% { opacity: 1; transform: translateX(2.6px); animation-timing-function: steps(1, end); }
  50% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  51.3% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.3% { opacity: 1; transform: translateX(2.6px); animation-timing-function: steps(1, end); }
  73.9% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateX(0px); }
}
@media (prefers-reduced-motion: reduce) { .la-speaker .la-speaker__woofer, .la-speaker .la-speaker__cone, .la-speaker .la-speaker__cap, .la-speaker .la-speaker__fx-hole, .la-speaker .la-speaker__tweeter, .la-speaker .la-speaker__fx-left, .la-speaker .la-speaker__fx-right { animation: none !important; } }
`

export function SpeakerIcon({ size = 24, animate, className, ...props }: SpeakerIconProps) {
  const id = `la-speaker-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-speaker${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cone`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle className="la-speaker__fx-hole" cx="12" cy="14" r="1.6" fill="#000" />
        </mask>
      </defs>
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path className="la-speaker__tweeter" d="M12 6h.01" />
      <g className="la-speaker__woofer">
        <g mask={`url(#${id}-cone)`}>
          <circle className="la-speaker__cone" cx="12" cy="14" r="4" />
        </g>
      </g>
      <path className="la-speaker__cap" d="M12 14h.01" />
      <path className="la-speaker__fx-left" d="M.8 10.5a7 7 0 0 0 0 7" />
      <path className="la-speaker__fx-right" d="M23.2 10.5a7 7 0 0 1 0 7" />
    </svg>
  )
}

export default SpeakerIcon
