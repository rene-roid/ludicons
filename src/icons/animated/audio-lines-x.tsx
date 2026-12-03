import type { SVGProps } from 'react'

export interface AudioLinesXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the X peels off the corner and the music blares, the bars leaping past their height in a wave
// from the right; then the X is stamped back down and the sound dies, each bar sinking to a stub as the
// hush spreads leftward, before they timidly grow back. Same centred-dash bars as audio-lines.
const css = `
.la-audio-lines-x .la-audio-lines-x__bar { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x .la-audio-lines-x__x { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar, .la-audio-lines-x.la-on .la-audio-lines-x__bar { animation: la-audio-lines-x-bar 1s both; }
.la-audio-lines-x:hover .la-audio-lines-x__d1, .la-audio-lines-x.la-on .la-audio-lines-x__d1 { animation-delay: .03s; }
.la-audio-lines-x:hover .la-audio-lines-x__d2, .la-audio-lines-x.la-on .la-audio-lines-x__d2 { animation-delay: .06s; }
.la-audio-lines-x:hover .la-audio-lines-x__d3, .la-audio-lines-x.la-on .la-audio-lines-x__d3 { animation-delay: .09s; }
.la-audio-lines-x:hover .la-audio-lines-x__d4, .la-audio-lines-x.la-on .la-audio-lines-x__d4 { animation-delay: .12s; }
.la-audio-lines-x:hover .la-audio-lines-x__d5, .la-audio-lines-x.la-on .la-audio-lines-x__d5 { animation-delay: .15s; }
.la-audio-lines-x:hover .la-audio-lines-x__x, .la-audio-lines-x.la-on .la-audio-lines-x__x { animation: la-audio-lines-x-stamp 1.15s both; }
@keyframes la-audio-lines-x-bar {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in-out; }
  8% { stroke-dasharray: .8 2; stroke-dashoffset: -.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.14); animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: .75 2; stroke-dashoffset: -.125; transform: none; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  47% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  52% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 74% { stroke-dasharray: .15 2; stroke-dashoffset: -.425; transform: none; animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  88% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.04); animation-timing-function: ease-in-out; }
  96%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  11%, 35% { transform: rotate(-90deg) scale(0); opacity: 0; animation-timing-function: steps(1, end); }
  36% { transform: translate(-3.5px, -3.5px) scale(1.7) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  39% { opacity: 1; }
  45% { transform: scale(.82); animation-timing-function: ease-out; }
  53% { transform: scale(1.12) rotate(4deg); animation-timing-function: ease-in-out; }
  62% { transform: scale(.96) rotate(-1deg); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines-x .la-audio-lines-x__bar, .la-audio-lines-x .la-audio-lines-x__x { animation: none !important; } }
`

export function AudioLinesXIcon({ size = 24, animate, className, ...props }: AudioLinesXIconProps) {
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
      className={`la-audio-lines-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-lines-x__bar la-audio-lines-x__d5" pathLength={1} d="M2 10v3" />
      <path className="la-audio-lines-x__bar la-audio-lines-x__d4" pathLength={1} d="M6 6v11" />
      <path className="la-audio-lines-x__bar la-audio-lines-x__d3" pathLength={1} d="M10 3v18" />
      <path className="la-audio-lines-x__bar la-audio-lines-x__d2" pathLength={1} d="M14 8v6.35" />
      <path className="la-audio-lines-x__bar la-audio-lines-x__d1" pathLength={1} d="M18 5v8.1" />
      <path className="la-audio-lines-x__bar" pathLength={1} d="M22 10v3" />
      <g className="la-audio-lines-x__x">
        <path d="m17 17 5 5" />
        <path d="m22 17-5 5" />
      </g>
    </svg>
  )
}

export default AudioLinesXIcon
