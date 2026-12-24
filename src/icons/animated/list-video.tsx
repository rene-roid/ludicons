import type { SVGProps } from 'react'

export interface ListVideoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing the queue: play is pressed and turns into pause, and the top line becomes the progress bar: its knob runs
// along it from start to end, leaving the watched part thick behind it; at the end the bar empties and play comes
// back.
const css = `
.la-list-video .la-list-video__fx-seen, .la-list-video .la-list-video__fx-knob, .la-list-video .la-list-video__fx-pause { opacity: 0; }
.la-list-video .la-list-video__btn { transform-box: view-box; transform-origin: 18.5px 16.5px; }
.la-list-video .la-list-video__fx-knob { transform-box: view-box; transform-origin: 3px 5px; }
.la-list-video:hover .la-list-video__btn, .la-list-video.la-on .la-list-video__btn { animation: la-list-video-btn 1.15s both; }
.la-list-video:hover .la-list-video__play, .la-list-video.la-on .la-list-video__play { animation: la-list-video-play 1.15s both; }
.la-list-video:hover .la-list-video__fx-pause, .la-list-video.la-on .la-list-video__fx-pause { animation: la-list-video-pause 1.15s both; }
.la-list-video:hover .la-list-video__fx-seen, .la-list-video.la-on .la-list-video__fx-seen { animation: la-list-video-seen 1.15s both; }
.la-list-video:hover .la-list-video__fx-knob, .la-list-video.la-on .la-list-video__fx-knob { animation: la-list-video-knob 1.15s both; }
@keyframes la-list-video-btn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57%, 13.04% { transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.61%, 73.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.39% { transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.7%, 100% { transform: none; }
}
@keyframes la-list-video-play {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11.3% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-list-video-pause {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@keyframes la-list-video-seen {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  72.17%, 75.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  94.96%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; }
}
@keyframes la-list-video-knob {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  72.17%, 75.65% { opacity: 1; transform: translateX(18px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48% { opacity: 1; transform: translateX(18px) scale(.36); animation-timing-function: steps(1, end); }
  83.65% { opacity: 0; transform: translateX(18px) scale(.36); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-video .la-list-video__btn, .la-list-video .la-list-video__play, .la-list-video .la-list-video__fx-pause, .la-list-video .la-list-video__fx-seen, .la-list-video .la-list-video__fx-knob { animation: none !important; } }
`

export function ListVideoIcon({ size = 24, animate, className, ...props }: ListVideoIconProps) {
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
      className={`la-list-video${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H3" />
      <path d="M10 12H3" />
      <path d="M10 19H3" />
      <path className="la-list-video__fx-seen" pathLength={1} strokeWidth="3.6" d="M3 5h18" />
      <circle className="la-list-video__fx-knob" cx="3" cy="5" r="2.8" fill="currentColor" stroke="none" />
      <g className="la-list-video__btn">
        <path className="la-list-video__play" d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
        <path className="la-list-video__fx-pause" strokeWidth="2.8" d="M16.2 12.4v5.2M20.8 12.4v5.2" />
      </g>
    </svg>
  )
}

export default ListVideoIcon
