import type { SVGProps } from 'react'

export interface FilePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the play button is pressed and turns solid, and a progress bar runs across the foot of the page to its end; then the bar
// runs out and the button opens up again.
const css = `
.la-file-play__play { transform-box: view-box; transform-origin: 11.500px 14px; }
.la-file-play__fx-bar { opacity: 0; }
.la-file-play:hover .la-file-play__play, .la-file-play.la-on .la-file-play__play { animation: la-file-play-play 1s both; }
.la-file-play:hover .la-file-play__fx-bar, .la-file-play.la-on .la-file-play__fx-bar { animation: la-file-play-bar 1s both; }
@keyframes la-file-play-play {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11% { transform: scale(.72); fill: transparent; animation-timing-function: steps(1, end); }
  11.1% { transform: scale(.72); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 76% { transform: translateY(-2.5px); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  92.1%, 100% { transform: none; fill: transparent; }
}
@keyframes la-file-play-bar {
  0%, 23% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  23.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, .2, .6, .9); }
  64%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-file-play .la-file-play__play, .la-file-play .la-file-play__fx-bar { animation: none !important; } }
`

export function FilePlayIcon({ size = 24, animate, className, ...props }: FilePlayIconProps) {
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
      className={`la-file-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-play__play" d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" />
      <path className="la-file-play__fx-bar" pathLength={1} d="M8 18h8" />
    </svg>
  )
}

export default FilePlayIcon
