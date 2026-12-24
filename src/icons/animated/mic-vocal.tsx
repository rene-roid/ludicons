import { type SVGProps, useId } from 'react'

export interface MicVocalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sung into: two sound waves run up to the microphone, and with each one the level rises in its head until it is
// full; then it sinks back and the head is empty again.
const css = `
.la-mic-vocal .la-mic-vocal__fx-in-1, .la-mic-vocal .la-mic-vocal__fx-in-2, .la-mic-vocal .la-mic-vocal__fx-level { opacity: 0; }
.la-mic-vocal:hover .la-mic-vocal__fx-level, .la-mic-vocal.la-on .la-mic-vocal__fx-level { animation: la-mic-vocal-level 1.06s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-in-1, .la-mic-vocal.la-on .la-mic-vocal__fx-in-1 { animation: la-mic-vocal-in-1 1.06s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-in-2, .la-mic-vocal.la-on .la-mic-vocal__fx-in-2 { animation: la-mic-vocal-in-2 1.06s both; }
@keyframes la-mic-vocal-level {
  0% { opacity: 1; transform: translate(0px, 11px); animation-timing-function: linear; }
  21.7% { opacity: 1; transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  37.74% { opacity: 1; transform: translate(0px, 5.5px); animation-timing-function: linear; }
  42.45% { opacity: 1; transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.49% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.17%, 100% { opacity: 1; transform: translate(0px, 11px); }
}
@keyframes la-mic-vocal-in-1 {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.4px, 0px); animation-timing-function: steps(1, end); }
  1.89% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.4px, 0px); animation-timing-function: linear; }
  11.46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.9299999999999998px, 0px); animation-timing-function: linear; }
  19.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(2.07px, 0px); animation-timing-function: linear; }
  29.25% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(3.4px, 0px); animation-timing-function: steps(1, end); }
  29.34%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(3.4px, 0px); }
}
@keyframes la-mic-vocal-in-2 {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.4px, 0px); animation-timing-function: steps(1, end); }
  22.64% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.4px, 0px); animation-timing-function: linear; }
  32.22% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.9299999999999998px, 0px); animation-timing-function: linear; }
  40.42% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(2.07px, 0px); animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(3.4px, 0px); animation-timing-function: steps(1, end); }
  50.09%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(3.4px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic-vocal .la-mic-vocal__fx-level, .la-mic-vocal .la-mic-vocal__fx-in-1, .la-mic-vocal .la-mic-vocal__fx-in-2 { animation: none !important; } }
`

export function MicVocalIcon({ size = 24, animate, className, ...props }: MicVocalIconProps) {
  const id = `la-mic-vocal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mic-vocal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-head`}>
          <circle cx="16" cy="7" r="5" />
        </clipPath>
      </defs>
      <path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" />
      <path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2s-2.775-3.369-1.5-4.5" />
      <circle cx="16" cy="7" r="5" />
      <g clipPath={`url(#${id}-head)`}>
        <rect className="la-mic-vocal__fx-level" x="10" y="1" width="12" height="12" fill="currentColor" stroke="none" />
      </g>
      <path className="la-mic-vocal__fx-in-1" pathLength={1} d="M4 2.6a7 7 0 0 1 0 7.2" />
      <path className="la-mic-vocal__fx-in-2" pathLength={1} d="M4 2.6a7 7 0 0 1 0 7.2" />
    </svg>
  )
}

export default MicVocalIcon
