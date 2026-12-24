import { type SVGProps } from 'react'

export interface SpeakerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the woofer punches twice on the beat, its ring swelling thick and easing back, and each beat sends a
// sound wave out of both sides that thins out as it goes; the tweeter ticks in between.
const css = `
.la-speaker { overflow: visible; }
.la-speaker .la-speaker__fx-left { opacity: 0; }
.la-speaker .la-speaker__fx-right { opacity: 0; }
.la-speaker:hover .la-speaker__woofer, .la-speaker.la-on .la-speaker__woofer { animation: la-speaker-woofer 1.05s both; }
.la-speaker:hover .la-speaker__tweeter, .la-speaker.la-on .la-speaker__tweeter { animation: la-speaker-tweeter 1.05s both; }
.la-speaker:hover .la-speaker__fx-left, .la-speaker.la-on .la-speaker__fx-left { animation: la-speaker-fx-left 1.05s both; }
.la-speaker:hover .la-speaker__fx-right, .la-speaker.la-on .la-speaker__fx-right { animation: la-speaker-fx-right 1.05s both; }
@keyframes la-speaker-woofer {
  0%, 2.86% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  10.48% { stroke-width: 4.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.29%, 40.95% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  48.57% { stroke-width: 4.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { stroke-width: 2; }
}
@keyframes la-speaker-tweeter {
  0%, 24.76% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  31.43% { stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71%, 60.95% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  67.62% { stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.62%, 100% { stroke-width: 2; }
}
@keyframes la-speaker-fx-left {
  0% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  7.62% { opacity: 1; transform: none; stroke-width: 0; animation-timing-function: linear; }
  13.33% { opacity: 1; transform: translate(-0.7px, 0px); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  39.05% { opacity: 1; transform: translate(-2.8px, 0px); stroke-width: 0; animation-timing-function: steps(1, end); }
  39.24% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; transform: none; stroke-width: 0; animation-timing-function: linear; }
  51.43% { opacity: 1; transform: translate(-0.7px, 0px); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  77.14% { opacity: 1; transform: translate(-2.8px, 0px); stroke-width: 0; animation-timing-function: steps(1, end); }
  77.33% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-width: 0; }
}
@keyframes la-speaker-fx-right {
  0% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  7.62% { opacity: 1; transform: none; stroke-width: 0; animation-timing-function: linear; }
  13.33% { opacity: 1; transform: translate(0.7px, 0px); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  39.05% { opacity: 1; transform: translate(2.8px, 0px); stroke-width: 0; animation-timing-function: steps(1, end); }
  39.24% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; transform: none; stroke-width: 0; animation-timing-function: linear; }
  51.43% { opacity: 1; transform: translate(0.7px, 0px); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  77.14% { opacity: 1; transform: translate(2.8px, 0px); stroke-width: 0; animation-timing-function: steps(1, end); }
  77.33% { opacity: 0; transform: none; stroke-width: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-width: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-speaker .la-speaker__woofer, .la-speaker .la-speaker__tweeter, .la-speaker .la-speaker__fx-left, .la-speaker .la-speaker__fx-right { animation: none !important; } }
`

export function SpeakerIcon({ size = 24, animate, className, ...props }: SpeakerIconProps) {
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
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path className="la-speaker__tweeter" d="M12 6h.01" />
      <circle className="la-speaker__woofer" cx="12" cy="14" r="4" />
      <path d="M12 14h.01" />
      <path className="la-speaker__fx-left" d="M.8 10.5a8 8 0 0 0 0 7" />
      <path className="la-speaker__fx-right" d="M23.2 10.5a8 8 0 0 1 0 7" />
    </svg>
  )
}

export default SpeakerIcon
