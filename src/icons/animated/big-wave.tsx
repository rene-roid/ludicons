import type { SVGProps } from 'react'

export interface BigWaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wave breaking: the big wave draws back, pitches forward and throws its lip out, and the lip comes crashing down in
// front, curling over into a low hook just above the water: the swell below drops two pixels with the blow and the little
// wave beside it jumps. The spent wave sinks a little, then builds again, rising back up into the curl.
// The wave is an __fx stand-in whose shape changes (its trough stays put).
const css = `
.la-big-wave .la-big-wave__fx-wave { opacity: 0; }
.la-big-wave:hover .la-big-wave__wave, .la-big-wave.la-on .la-big-wave__wave { animation: la-big-wave-hide 1.05s both; }
.la-big-wave:hover .la-big-wave__fx-wave, .la-big-wave.la-on .la-big-wave__fx-wave { animation: la-big-wave-break 1.05s both; }
.la-big-wave:hover .la-big-wave__swell, .la-big-wave.la-on .la-big-wave__swell { animation: la-big-wave-drop 1.05s both; }
.la-big-wave:hover .la-big-wave__foam, .la-big-wave.la-on .la-big-wave__foam { animation: la-big-wave-kick 1.05s both; }
@keyframes la-big-wave-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  99.5% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-big-wave-break {
  0% { opacity: 0; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  17% { opacity: 1; d: path("M2 7.38C4.01 5.88 4.99 3.96 7.97 3.79C9.92 3.45 11.73 4.23 12.29 5.57C12.4 5.83 12.21 6.09 11.94 6.14C9.49 6.57 7.86 8.9 8.29 11.35C8.76 13.63 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  28% { opacity: 1; d: path("M2 7.38C6.09 4.11 10.17 1.46 15.18 2.61C17.72 3.66 19.27 5.73 19.29 7.46C19.33 7.83 19.01 7.88 18.79 7.72C16.22 6.07 12.92 6.71 11.47 8.97C9.91 11.62 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.55, 0, 1, .5); }
  38%, 46% { opacity: 1; d: path("M2 7.38C5.6 5 8.6 3.6 12 3.6C15.6 3.6 18.4 6.6 18.6 10.4C18.62 10.9 18.2 11.2 17.8 10.9C16.4 9.4 13.6 8.4 12.4 10.2C11.4 11.8 11.6 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  64% { opacity: 1; d: path("M2 8.9C4.6 7.44 6.75 5.64 10.18 5.64C12.06 5.64 13.62 6.48 13.92 7.59C13.98 7.8 13.76 7.98 13.5 7.98C11.14 7.98 9.23 9.55 9.23 11.49C9.23 13.43 11.14 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  92% { opacity: 1; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: steps(1, end); }
  99.5%, 100% { opacity: 0; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); }
}
@keyframes la-big-wave-drop {
  0%, 37.9% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  46% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  54%, 100% { transform: none; }
}
@keyframes la-big-wave-kick {
  0%, 37.9% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-big-wave .la-big-wave__wave, .la-big-wave .la-big-wave__swell, .la-big-wave .la-big-wave__fx-wave, .la-big-wave .la-big-wave__foam { animation: none !important; } }
`

export function BigWaveIcon({ size = 24, animate, className, ...props }: BigWaveIconProps) {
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
      className={`la-big-wave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-big-wave__foam" d="M2 14c.6.5 1.2 1 2.5 1 .633 0 1.106-.128 1.5-.32" />
      <path className="la-big-wave__swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-big-wave__wave" d="M2 7.383C4.583 5.313 6.397 3 10 3c1.984 0 3.63 1.083 3.946 2.504.06.27-.17.496-.446.496a1 1 0 1 0 0 9c3 0 3-2 6-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-big-wave__fx-wave" d="M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14" />
    </svg>
  )
}

export default BigWaveIcon
