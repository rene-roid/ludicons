import type { SVGProps } from 'react'

export interface ListMusicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing the playlist: the note hops on the beat, its head filling up solid, and with every beat the next song
// down the list plays: its line turns into a sound wave that runs along it, and goes quiet again.
const css = `
.la-list-music .la-list-music__fx-wave-1, .la-list-music .la-list-music__fx-wave-2, .la-list-music .la-list-music__fx-wave-3, .la-list-music .la-list-music__fx-beat { opacity: 0; }
.la-list-music .la-list-music__fx-wave-1 { transform-box: view-box; transform-origin: 0px 5px; }
.la-list-music .la-list-music__fx-wave-2 { transform-box: view-box; transform-origin: 0px 12px; }
.la-list-music .la-list-music__fx-wave-3 { transform-box: view-box; transform-origin: 0px 19px; }
.la-list-music:hover .la-list-music__note, .la-list-music.la-on .la-list-music__note { animation: la-list-music-note 1.1s both; }
.la-list-music:hover .la-list-music__fx-beat, .la-list-music.la-on .la-list-music__fx-beat { animation: la-list-music-beat 1.1s both; }
.la-list-music:hover .la-list-music__row-1, .la-list-music.la-on .la-list-music__row-1 { animation: la-list-music-row-1 1.1s both; }
.la-list-music:hover .la-list-music__row-2, .la-list-music.la-on .la-list-music__row-2 { animation: la-list-music-row-2 1.1s both; }
.la-list-music:hover .la-list-music__row-3, .la-list-music.la-on .la-list-music__row-3 { animation: la-list-music-row-3 1.1s both; }
.la-list-music:hover .la-list-music__fx-wave-1, .la-list-music.la-on .la-list-music__fx-wave-1 { animation: la-list-music-wave-1 1.1s both; }
.la-list-music:hover .la-list-music__fx-wave-2, .la-list-music.la-on .la-list-music__fx-wave-2 { animation: la-list-music-wave-2 1.1s both; }
.la-list-music:hover .la-list-music__fx-wave-3, .la-list-music.la-on .la-list-music__fx-wave-3 { animation: la-list-music-wave-3 1.1s both; }
@keyframes la-list-music-note {
  0%, 4.09% { transform: none; animation-timing-function: ease-out; }
  11.82% { transform: translateY(-2.6px); animation-timing-function: ease-in; }
  21.82%, 31.36% { transform: none; animation-timing-function: ease-out; }
  39.09% { transform: translateY(-2.6px); animation-timing-function: ease-in; }
  49.09%, 58.64% { transform: none; animation-timing-function: ease-out; }
  66.36% { transform: translateY(-2.6px); animation-timing-function: ease-in; }
  76.36%, 100% { transform: none; }
}
@keyframes la-list-music-beat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.18% { opacity: 1; animation-timing-function: steps(1, end); }
  25.45% { opacity: 0; animation-timing-function: steps(1, end); }
  35.45% { opacity: 1; animation-timing-function: steps(1, end); }
  52.73% { opacity: 0; animation-timing-function: steps(1, end); }
  62.73% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-list-music-row-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  35.55%, 100% { opacity: 1; }
}
@keyframes la-list-music-row-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  37.27% { opacity: 0; animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 1; }
}
@keyframes la-list-music-row-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  64.55% { opacity: 0; animation-timing-function: steps(1, end); }
  90.09%, 100% { opacity: 1; }
}
@keyframes la-list-music-wave-1 {
  0% { opacity: 0; transform: scaleY(.4); stroke-dasharray: 20.779 99; stroke-dashoffset: -16.623; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scaleY(.4); stroke-dasharray: 20.779 99; stroke-dashoffset: -16.623; animation-timing-function: linear; }
  14.09% { opacity: 1; transform: translateX(1.664px); stroke-dasharray: 20.779 99; stroke-dashoffset: -13.964; animation-timing-function: linear; }
  31.36% { opacity: 1; transform: translateX(8.736px); stroke-dasharray: 20.779 99; stroke-dashoffset: -2.66; animation-timing-function: linear; }
  35.45% { opacity: 1; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 20.779 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  35.55% { opacity: 0; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 20.779 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-dasharray: 20.779 99; stroke-dashoffset: 0; }
}
@keyframes la-list-music-wave-2 {
  0% { opacity: 0; transform: scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: -16.623; animation-timing-function: steps(1, end); }
  37.27% { opacity: 1; transform: scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: -16.623; animation-timing-function: linear; }
  41.36% { opacity: 1; transform: translateX(1.664px); stroke-dasharray: 12.787 99; stroke-dashoffset: -13.964; animation-timing-function: linear; }
  58.64% { opacity: 1; transform: translateX(8.736px); stroke-dasharray: 12.787 99; stroke-dashoffset: -2.66; animation-timing-function: linear; }
  62.73% { opacity: 1; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.82% { opacity: 0; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-dasharray: 12.787 99; stroke-dashoffset: 0; }
}
@keyframes la-list-music-wave-3 {
  0% { opacity: 0; transform: scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: -16.623; animation-timing-function: steps(1, end); }
  64.55% { opacity: 1; transform: scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: -16.623; animation-timing-function: linear; }
  68.64% { opacity: 1; transform: translateX(1.664px); stroke-dasharray: 12.787 99; stroke-dashoffset: -13.964; animation-timing-function: linear; }
  85.91% { opacity: 1; transform: translateX(8.736px); stroke-dasharray: 12.787 99; stroke-dashoffset: -2.66; animation-timing-function: linear; }
  90% { opacity: 1; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  90.09% { opacity: 0; transform: translateX(10.4px) scaleY(.4); stroke-dasharray: 12.787 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-dasharray: 12.787 99; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-music .la-list-music__note, .la-list-music .la-list-music__fx-beat, .la-list-music .la-list-music__row-1, .la-list-music .la-list-music__row-2, .la-list-music .la-list-music__row-3, .la-list-music .la-list-music__fx-wave-1, .la-list-music .la-list-music__fx-wave-2, .la-list-music .la-list-music__fx-wave-3 { animation: none !important; } }
`

export function ListMusicIcon({ size = 24, animate, className, ...props }: ListMusicIconProps) {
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
      className={`la-list-music${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-music__row-1" d="M16 5H3" />
      <path className="la-list-music__row-2" d="M11 12H3" />
      <path className="la-list-music__row-3" d="M11 19H3" />
      <path className="la-list-music__fx-wave-1" d="M-7.4 5q1.3 -3 2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0" />
      <path className="la-list-music__fx-wave-2" d="M-7.4 12q1.3 -3 2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0" />
      <path className="la-list-music__fx-wave-3" d="M-7.4 19q1.3 -3 2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0t2.6 0" />
      <g className="la-list-music__note">
        <path d="M21 16V5" />
        <circle cx="18" cy="16" r="3" />
        <circle className="la-list-music__fx-beat" cx="18" cy="16" r="3" fill="currentColor" />
      </g>
    </svg>
  )
}

export default ListMusicIcon
