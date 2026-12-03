import type { SVGProps } from 'react'

export interface AudioLinesOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling the plug: the slash lifts off to its corner and the music blares, the bars leaping past their
// height in a wave from the left; then the slash slices back down through them and each bar collapses to
// a stub the moment it is cut, left to right, before they limp back to their broken lengths. Whole bars
// shrink with a centred dash (like audio-lines); the cut bars scale about their original centre.
const css = `
.la-audio-lines-off .la-audio-lines-off__bar { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off .la-audio-lines-off__cut-10 { transform-box: view-box; transform-origin: 10px 12px; }
.la-audio-lines-off .la-audio-lines-off__cut-14 { transform-box: view-box; transform-origin: 14px 11.5px; }
.la-audio-lines-off:hover .la-audio-lines-off__bar, .la-audio-lines-off.la-on .la-audio-lines-off__bar { animation: la-audio-lines-off-bar 1s both; }
.la-audio-lines-off:hover :is(.la-audio-lines-off__cut-10, .la-audio-lines-off__cut-14), .la-audio-lines-off.la-on :is(.la-audio-lines-off__cut-10, .la-audio-lines-off__cut-14) { animation: la-audio-lines-off-cut 1s both; }
.la-audio-lines-off:hover .la-audio-lines-off__d1, .la-audio-lines-off.la-on .la-audio-lines-off__d1 { animation-delay: .03s; }
.la-audio-lines-off:hover .la-audio-lines-off__d2, .la-audio-lines-off.la-on .la-audio-lines-off__d2 { animation-delay: .06s; }
.la-audio-lines-off:hover .la-audio-lines-off__d3, .la-audio-lines-off.la-on .la-audio-lines-off__d3 { animation-delay: .09s; }
.la-audio-lines-off:hover .la-audio-lines-off__d4, .la-audio-lines-off.la-on .la-audio-lines-off__d4 { animation-delay: .12s; }
.la-audio-lines-off:hover .la-audio-lines-off__d5, .la-audio-lines-off.la-on .la-audio-lines-off__d5 { animation-delay: .15s; }
.la-audio-lines-off:hover .la-audio-lines-off__slash, .la-audio-lines-off.la-on .la-audio-lines-off__slash { animation: la-audio-lines-off-slash 1.15s both; }
@keyframes la-audio-lines-off-bar {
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
@keyframes la-audio-lines-off-cut {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: scaleY(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: scaleY(1.14); animation-timing-function: ease-in-out; }
  30% { transform: scaleY(.75); animation-timing-function: ease-in-out; }
  40% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  47% { transform: none; }
  52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 74% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  88% { transform: scaleY(1.04); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-audio-lines-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  12%, 43.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  59%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines-off .la-audio-lines-off__bar, .la-audio-lines-off .la-audio-lines-off__cut-10, .la-audio-lines-off .la-audio-lines-off__cut-14, .la-audio-lines-off .la-audio-lines-off__slash { animation: none !important; } }
`

export function AudioLinesOffIcon({ size = 24, animate, className, ...props }: AudioLinesOffIconProps) {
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
      className={`la-audio-lines-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-lines-off__bar" pathLength={1} d="M2 10v3" />
      <path className="la-audio-lines-off__bar la-audio-lines-off__d1" pathLength={1} d="M6 6v11" />
      <g className="la-audio-lines-off__cut-10 la-audio-lines-off__d2">
        <path d="M10 10v11" />
        <path d="M10 3v1.35" />
      </g>
      <g className="la-audio-lines-off__cut-14 la-audio-lines-off__d3">
        <path d="M14 14v1" />
        <path d="M14 8v.35" />
      </g>
      <path className="la-audio-lines-off__bar la-audio-lines-off__d4" pathLength={1} d="M18 5v7.35" />
      <path className="la-audio-lines-off__bar la-audio-lines-off__d5" pathLength={1} d="M22 10v3" />
      <path className="la-audio-lines-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default AudioLinesOffIcon
