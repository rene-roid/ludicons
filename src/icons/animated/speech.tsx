import { type SVGProps, useId } from 'react'

export interface SpeechIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It really talks: the head turns solid, gets an eye and a nose, and opens its mouth wide for one word after another,
// and every word leaves its lips as a wave that grows on its way out; the last two stay hanging in the air.
const css = `
.la-speech .la-speech__fx-head, .la-speech .la-speech__fx-mouth, .la-speech .la-speech__fx-eye, .la-speech .la-speech__fx-wave-a, .la-speech .la-speech__fx-wave-b { opacity: 0; }
.la-speech .la-speech__fx-mouth { transform-box: view-box; transform-origin: 8px 12.4px; }
.la-speech:hover .la-speech__fx-head, .la-speech.la-on .la-speech__fx-head { animation: la-speech-prop-head 1.2s both; }
.la-speech:hover .la-speech__fx-eye, .la-speech.la-on .la-speech__fx-eye { animation: la-speech-prop-eye 1.2s both; }
.la-speech:hover .la-speech__fx-mouth, .la-speech.la-on .la-speech__fx-mouth { animation: la-speech-prop-mouth 1.2s both; }
.la-speech:hover .la-speech__near, .la-speech.la-on .la-speech__near { animation: la-speech-near 1.2s both; }
.la-speech:hover .la-speech__far, .la-speech.la-on .la-speech__far { animation: la-speech-far 1.2s both; }
.la-speech:hover .la-speech__fx-wave-a, .la-speech.la-on .la-speech__fx-wave-a { animation: la-speech-prop-wave-a 1.2s both; }
.la-speech:hover .la-speech__fx-wave-b, .la-speech.la-on .la-speech__fx-wave-b { animation: la-speech-prop-wave-b 1.2s both; }
@keyframes la-speech-prop-head {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-speech-prop-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  43.33% { opacity: 0; animation-timing-function: steps(1, end); }
  48.33% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-speech-prop-mouth {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { opacity: 1; transform: scaleY(1); animation-timing-function: linear; }
  13.33% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.08% { opacity: 1; transform: scaleY(.1); animation-timing-function: linear; }
  25% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { opacity: 1; transform: scaleY(0.75); animation-timing-function: linear; }
  34.17% { opacity: 1; transform: scaleY(0.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.92% { opacity: 1; transform: scaleY(.1); animation-timing-function: linear; }
  45.83% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { opacity: 1; transform: scaleY(1); animation-timing-function: linear; }
  55% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.75% { opacity: 1; transform: scaleY(.1); animation-timing-function: linear; }
  66.67% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; transform: scaleY(0.8); animation-timing-function: linear; }
  75.83% { opacity: 1; transform: scaleY(0.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.58% { opacity: 1; transform: scaleY(.1); animation-timing-function: linear; }
  91.67%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-speech-near {
  0% { opacity: 1; stroke-width: 2; d: path("M17 15a3.5 3.5 0 0 0-.025-4.975"); animation-timing-function: linear; }
  20% { opacity: 1; stroke-width: 2; d: path("M19.8 17.8a7.5 7.5 0 0 0 .003-10.603"); animation-timing-function: linear; }
  25.83% { opacity: 1; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); animation-timing-function: steps(1, end); }
  25.92% { opacity: 0; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; stroke-width: 2; d: path("M17 15a3.5 3.5 0 0 0-.025-4.975"); }
}
@keyframes la-speech-far {
  0% { opacity: 1; stroke-width: 2; d: path("M19.8 17.8a7.5 7.5 0 0 0 .003-10.603"); animation-timing-function: linear; }
  5.83% { opacity: 1; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); animation-timing-function: steps(1, end); }
  5.92% { opacity: 0; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: linear; }
  71.67% { opacity: 1; stroke-width: 2; d: path("M18.2 16.18a5.2 5.2 0 0 0 .003 -7.35"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; stroke-width: 2; d: path("M19.8 17.8a7.5 7.5 0 0 0 .003-10.603"); }
}
@keyframes la-speech-prop-wave-a {
  0% { opacity: 0; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: linear; }
  44.17% { opacity: 1; stroke-width: 2; d: path("M19.89 17.87a7.6 7.6 0 0 0 .003 -10.75"); animation-timing-function: linear; }
  50% { opacity: 1; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); animation-timing-function: steps(1, end); }
  50.08%, 100% { opacity: 0; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); }
}
@keyframes la-speech-prop-wave-b {
  0% { opacity: 0; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; stroke-width: 2; d: path("M15.37 13.35a1.2 1.2 0 0 0 -.025 -1.7"); animation-timing-function: linear; }
  65% { opacity: 1; stroke-width: 2; d: path("M19.89 17.87a7.6 7.6 0 0 0 .003 -10.75"); animation-timing-function: linear; }
  70.83% { opacity: 1; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); animation-timing-function: steps(1, end); }
  70.92%, 100% { opacity: 0; stroke-width: 0.6; d: path("M20.46 18.44a8.4 8.4 0 0 0 .003 -11.88"); }
}
@media (prefers-reduced-motion: reduce) { .la-speech .la-speech__fx-head, .la-speech .la-speech__fx-eye, .la-speech .la-speech__fx-mouth, .la-speech .la-speech__near, .la-speech .la-speech__far, .la-speech .la-speech__fx-wave-a, .la-speech .la-speech__fx-wave-b { animation: none !important; } }
`

export function SpeechIcon({ size = 24, animate, className, ...props }: SpeechIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const faceId = `la-speech-face-${uid}`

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
      <defs>
        <mask id={faceId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-speech__fx-mouth" fill="black" d="M7.6 12.4 16 9v6.8z" />
          <circle className="la-speech__fx-eye" fill="black" cx="9.6" cy="7.8" r="1.25" />
        </mask>
      </defs>
      <g mask={`url(#${faceId})`}>
        <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20" />
        <path className="la-speech__fx-head" fill="currentColor" d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V11l1.3-.6-1.3-2.1A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20z" />
      </g>
      <path className="la-speech__far" d="M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" />
      <path className="la-speech__near" d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
      <path className="la-speech__fx-wave-a" d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
      <path className="la-speech__fx-wave-b" d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
    </svg>
  )
}

export default SpeechIcon
