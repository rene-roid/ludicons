import { type SVGProps } from 'react'

export interface SpeechIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speaking: twice, a new sound wave leaves the mouth and the wave in front of it rolls on one place, the outer one dying away at the edge.
// Same beat as volume-2. The stroke width is counter-scaled, so a wave keeps its line weight as it grows.
const css = `
.la-speech .la-speech__fx-new { opacity: 0; }
.la-speech .la-speech__near { transform-box: view-box; transform-origin: 14.5px 12.5px; }
.la-speech .la-speech__far { transform-box: view-box; transform-origin: 14.5px 12.5px; }
.la-speech .la-speech__fx-new { transform-box: view-box; transform-origin: 14.5px 12.5px; }
.la-speech:hover .la-speech__far, .la-speech.la-on .la-speech__far { animation: la-speech-far 0.8s both; }
.la-speech:hover .la-speech__near, .la-speech.la-on .la-speech__near { animation: la-speech-near 0.8s both; }
.la-speech:hover .la-speech__fx-new, .la-speech.la-on .la-speech__fx-new { animation: la-speech-new 0.8s both; }
@keyframes la-speech-far {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .8, 1); }
  16.25% { opacity: 1; transform: scale(1.12); stroke-width: 0px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .8, 1); }
  63.75% { opacity: 1; transform: scale(1.12); stroke-width: 0px; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-speech-near {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  13.38% { opacity: 1; transform: scale(1.47); stroke-width: 1.36px; animation-timing-function: linear; }
  21.75% { opacity: 1; transform: scale(1.81); stroke-width: 1.11px; animation-timing-function: linear; }
  30.13% { opacity: 1; transform: scale(2.02); stroke-width: 0.99px; animation-timing-function: linear; }
  38.5% { opacity: 1; transform: scale(2.12); stroke-width: 0.94px; animation-timing-function: linear; }
  46.88% { opacity: 1; transform: scale(2.14); stroke-width: 0.93px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  60.88% { opacity: 1; transform: scale(1.47); stroke-width: 1.36px; animation-timing-function: linear; }
  69.25% { opacity: 1; transform: scale(1.81); stroke-width: 1.11px; animation-timing-function: linear; }
  77.63% { opacity: 1; transform: scale(2.02); stroke-width: 0.99px; animation-timing-function: linear; }
  86% { opacity: 1; transform: scale(2.12); stroke-width: 0.94px; animation-timing-function: linear; }
  94.38% { opacity: 1; transform: scale(2.14); stroke-width: 0.93px; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-speech-new {
  0% { opacity: 0; transform: scale(.45); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  16.25% { opacity: 1; transform: scale(0.5); stroke-width: 4px; animation-timing-function: linear; }
  22.38% { opacity: 1; transform: scale(0.71); stroke-width: 2.83px; animation-timing-function: linear; }
  28.5% { opacity: 1; transform: scale(0.85); stroke-width: 2.34px; animation-timing-function: linear; }
  34.63% { opacity: 1; transform: scale(0.94); stroke-width: 2.12px; animation-timing-function: linear; }
  40.75% { opacity: 1; transform: scale(0.99); stroke-width: 2.02px; animation-timing-function: linear; }
  46.88% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  63.75% { opacity: 1; transform: scale(0.5); stroke-width: 4px; animation-timing-function: linear; }
  69.88% { opacity: 1; transform: scale(0.71); stroke-width: 2.83px; animation-timing-function: linear; }
  76% { opacity: 1; transform: scale(0.85); stroke-width: 2.34px; animation-timing-function: linear; }
  82.13% { opacity: 1; transform: scale(0.94); stroke-width: 2.12px; animation-timing-function: linear; }
  88.25% { opacity: 1; transform: scale(0.99); stroke-width: 2.02px; animation-timing-function: linear; }
  94.38% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  95.25%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-speech .la-speech__far, .la-speech .la-speech__near, .la-speech .la-speech__fx-new { animation: none !important; } }
`

export function SpeechIcon({ size = 24, animate, className, ...props }: SpeechIconProps) {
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
      className={`la-speech${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20" />
      <path className="la-speech__far" d="M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" />
      <path className="la-speech__near" d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
      <path className="la-speech__fx-new" d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
    </svg>
  )
}

export default SpeechIcon
