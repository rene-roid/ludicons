import type { SVGProps } from 'react'

export interface AudioLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The beat drops: the music hushes and every bar sinks into a stub, holds its breath, then the bass
// kicks and the bars blast back up past their height in a shockwave that runs out from the tallest bar,
// and bounce twice to rest. The bars shrink with a centred dash so their round caps stay round.
const css = `
.la-audio-lines .la-audio-lines__bar { transform-box: fill-box; transform-origin: center; }
.la-audio-lines:hover .la-audio-lines__bar, .la-audio-lines.la-on .la-audio-lines__bar { animation: la-audio-lines-drop .95s both; }
.la-audio-lines:hover .la-audio-lines__d1, .la-audio-lines.la-on .la-audio-lines__d1 { animation-delay: .06s; }
.la-audio-lines:hover .la-audio-lines__d2, .la-audio-lines.la-on .la-audio-lines__d2 { animation-delay: .12s; }
.la-audio-lines:hover .la-audio-lines__d3, .la-audio-lines.la-on .la-audio-lines__d3 { animation-delay: .18s; }
@keyframes la-audio-lines-drop {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  18%, 30% { stroke-dasharray: .15 2; stroke-dashoffset: -.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.16); animation-timing-function: ease-in-out; }
  54% { stroke-dasharray: .62 2; stroke-dashoffset: -.19; transform: none; animation-timing-function: ease-in-out; }
  65% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  76% { stroke-dasharray: .86 2; stroke-dashoffset: -.07; transform: none; animation-timing-function: ease-in-out; }
  87%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines .la-audio-lines__bar { animation: none !important; } }
`

export function AudioLinesIcon({ size = 24, animate, className, ...props }: AudioLinesIconProps) {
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
      className={`la-audio-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-lines__bar la-audio-lines__d2" pathLength={1} d="M2 10v3" />
      <path className="la-audio-lines__bar la-audio-lines__d1" pathLength={1} d="M6 6v11" />
      <path className="la-audio-lines__bar" pathLength={1} d="M10 3v18" />
      <path className="la-audio-lines__bar la-audio-lines__d1" pathLength={1} d="M14 8v7" />
      <path className="la-audio-lines__bar la-audio-lines__d2" pathLength={1} d="M18 5v13" />
      <path className="la-audio-lines__bar la-audio-lines__d3" pathLength={1} d="M22 10v3" />
    </svg>
  )
}

export default AudioLinesIcon
