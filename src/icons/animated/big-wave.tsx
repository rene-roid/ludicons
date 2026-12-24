import type { SVGProps } from 'react'

export interface BigWaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wave breaking: the big wave rears back, then pitches forward over its barrel and its lip throws spray off ahead of it,
// while the swell below rolls on to the right; then the wave rises back into shape.
// The wave is an __fx stand-in whose shape bends about the barrel's foot (the back slope stays on the sea, the trough
// stays put); the swell is a longer __fx copy that slides one wavelength right inside a fixed dash window.
const css = `
.la-big-wave .la-big-wave__fx-wave, .la-big-wave .la-big-wave__fx-swell, .la-big-wave .la-big-wave__fx-spray { opacity: 0; }
.la-big-wave:hover .la-big-wave__wave, .la-big-wave.la-on .la-big-wave__wave { animation: la-big-wave-hide 1.2s both; }
.la-big-wave:hover .la-big-wave__swell, .la-big-wave.la-on .la-big-wave__swell { animation: la-big-wave-hide 1.2s both; }
.la-big-wave:hover .la-big-wave__fx-wave, .la-big-wave.la-on .la-big-wave__fx-wave { animation: la-big-wave-pitch 1.2s both; }
.la-big-wave:hover .la-big-wave__fx-swell, .la-big-wave.la-on .la-big-wave__fx-swell { animation: la-big-wave-roll 1.2s both; }
.la-big-wave:hover .la-big-wave__fx-spray, .la-big-wave.la-on .la-big-wave__fx-spray { animation: la-big-wave-spray 1.2s both; }
@keyframes la-big-wave-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  99.5% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-big-wave-pitch {
  0% { opacity: 0; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { opacity: 1; d: path("M2 7.38C4.23 5.65 5.54 3.55 8.76 3.43C10.74 3.22 12.49 4.13 12.95 5.51C13.04 5.77 12.83 6.02 12.56 6.05C10.09 6.31 8.29 8.52 8.55 11C8.85 13.37 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 44% { opacity: 1; d: path("M2 7.38C5.83 4.3 9.51 1.64 14.32 2.53C16.18 3.21 17.36 4.79 17.17 6.23C17.13 6.5 16.84 6.64 16.58 6.54C14.24 5.69 11.66 6.9 10.81 9.23C9.73 11.82 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85% { opacity: 1; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); animation-timing-function: steps(1, end); }
  99.5% { opacity: 0; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); }
  100% { opacity: 0; d: path("M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14"); }
}
@keyframes la-big-wave-roll {
  0% { opacity: 0; transform: none; stroke-dasharray: 22.0965 60; stroke-dashoffset: -11.0483; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; transform: none; stroke-dasharray: 22.0965 60; stroke-dashoffset: -11.0483; }
  20% { opacity: 1; transform: none; stroke-dasharray: 22.0965 60; stroke-dashoffset: -11.0483; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92% { opacity: 1; transform: translateX(10px); stroke-dasharray: 22.0965 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  99.5% { opacity: 0; transform: none; stroke-dasharray: 22.0965 60; stroke-dashoffset: -11.0483; }
  100% { opacity: 0; transform: none; stroke-dasharray: 22.0965 60; stroke-dashoffset: -11.0483; }
}
@keyframes la-big-wave-spray {
  0%, 35% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  35.1% { opacity: 1; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  46% { opacity: 1; transform: translate(.1px, -.3px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  62% { opacity: 1; transform: translate(.2px, -.5px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
  62.1%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-big-wave .la-big-wave__wave, .la-big-wave .la-big-wave__swell, .la-big-wave .la-big-wave__fx-wave, .la-big-wave .la-big-wave__fx-swell, .la-big-wave .la-big-wave__fx-spray { animation: none !important; } }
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
      <path d="M2 14c.6.5 1.2 1 2.5 1 .633 0 1.106-.128 1.5-.32" />
      <path className="la-big-wave__swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-big-wave__wave" d="M2 7.383C4.583 5.313 6.397 3 10 3c1.984 0 3.63 1.083 3.946 2.504.06.27-.17.496-.446.496a1 1 0 1 0 0 9c3 0 3-2 6-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-big-wave__fx-wave" d="M2 7.38C4.58 5.31 6.4 3 10 3C11.98 3 13.63 4.08 13.95 5.5C14.01 5.77 13.78 6 13.5 6C11.02 6 9 8.02 9 10.5C9 12.98 11.02 15 13.5 15C16.5 15 16.5 13 19.5 13C20.8 13 21.4 13.5 22 14" />
      <path className="la-big-wave__fx-swell" d="M-8 20C-7.4 20.5 -6.8 21 -5.5 21C-3 21 -3 19 -.5 19C.8 19 1.4 19.5 2 20C2.6 20.5 3.2 21 4.5 21C7 21 7 19 9.5 19C12.1 19 11.9 21 14.5 21C17 21 17 19 19.5 19C20.8 19 21.4 19.5 22 20" />
      <path className="la-big-wave__fx-spray" pathLength={1} strokeWidth={1.75} d="M18.9 4.9c.2-1.5 1.2-2.6 2.8-2.9" />
      <path className="la-big-wave__fx-spray" pathLength={1} strokeWidth={1.75} d="M19.2 8.1c.8-.6 1.8-.7 2.7-.3" />
    </svg>
  )
}

export default BigWaveIcon
