import { type SVGProps } from 'react'

export interface ListMusicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the note rises and falls to the beat with its head inked in, and the rows beside it move in and out like
// the bars of a level meter before they settle.
const css = `
.la-list-music .la-list-music__fx-beat { transform-box: view-box; transform-origin: 18px 16px; transform: scale(0); }
.la-list-music:hover .la-list-music__note, .la-list-music.la-on .la-list-music__note { animation: la-list-music-note 1.05s both; }
.la-list-music:hover .la-list-music__fx-beat, .la-list-music.la-on .la-list-music__fx-beat { animation: la-list-music-beat 1.05s both; }
.la-list-music:hover .la-list-music__one, .la-list-music.la-on .la-list-music__one { animation: la-list-music-one 1.05s both; }
.la-list-music:hover .la-list-music__two, .la-list-music.la-on .la-list-music__two { animation: la-list-music-two 1.05s both; }
.la-list-music:hover .la-list-music__three, .la-list-music.la-on .la-list-music__three { animation: la-list-music-three 1.05s both; }
@keyframes la-list-music-note {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.57% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.76%, 100% { transform: none; }
}
@keyframes la-list-music-beat {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19%, 64.76% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: scale(0); }
}
@keyframes la-list-music-one {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.15; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.55; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-music-two {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11.43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.81% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.95% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  85.71%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-music-three {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.05% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.24%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-music .la-list-music__note, .la-list-music .la-list-music__fx-beat, .la-list-music .la-list-music__one, .la-list-music .la-list-music__two, .la-list-music .la-list-music__three { animation: none !important; } }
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
      <path className="la-list-music__one" pathLength={1} d="M16 5H3" />
      <path className="la-list-music__two" pathLength={1} d="M11 12H3" />
      <path className="la-list-music__three" pathLength={1} d="M11 19H3" />
      <g className="la-list-music__note">
        <path d="M21 16V5" />
        <circle cx="18" cy="16" r="3" />
        <circle className="la-list-music__fx-beat" cx="18" cy="16" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ListMusicIcon
