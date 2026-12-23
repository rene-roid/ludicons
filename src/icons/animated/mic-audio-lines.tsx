import type { SVGProps } from 'react'

export interface MicAudioLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speaking: the bars hush down to dots while the voice fills the mic, then it bursts out as one tall crest that rolls
// from the bars above the mic to the middle ones to the outer ones, and the level settles.
const css = `
.la-mic-audio-lines .la-mic-audio-lines__fx-level, .la-mic-audio-lines .la-mic-audio-lines__fx-top-l, .la-mic-audio-lines .la-mic-audio-lines__fx-top-r, .la-mic-audio-lines .la-mic-audio-lines__fx-mid-l, .la-mic-audio-lines .la-mic-audio-lines__fx-mid-r, .la-mic-audio-lines .la-mic-audio-lines__fx-out { opacity: 0; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-level, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-level { animation: la-mic-audio-lines-level 1.1s both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__bar, .la-mic-audio-lines.la-on .la-mic-audio-lines__bar { animation: la-mic-audio-lines-bar 1.1s steps(1, end) both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-top-l, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-top-l { animation: la-mic-audio-lines-top-l 1.1s both, la-mic-audio-lines-bars 1.1s steps(1, end) both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-top-r, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-top-r { animation: la-mic-audio-lines-top-r 1.1s both, la-mic-audio-lines-bars 1.1s steps(1, end) both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-mid-l, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-mid-l { animation: la-mic-audio-lines-mid-l 1.1s both, la-mic-audio-lines-bars 1.1s steps(1, end) both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-mid-r, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-mid-r { animation: la-mic-audio-lines-mid-r 1.1s both, la-mic-audio-lines-bars 1.1s steps(1, end) both; }
.la-mic-audio-lines:hover .la-mic-audio-lines__fx-out, .la-mic-audio-lines.la-on .la-mic-audio-lines__fx-out { animation: la-mic-audio-lines-out 1.1s both, la-mic-audio-lines-bars 1.1s steps(1, end) both; }
@keyframes la-mic-audio-lines-level {
  0%, 10% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  10.1% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26%, 66% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  82% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@keyframes la-mic-audio-lines-mid-l {
  0% { stroke-dasharray: 11 40; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  16%, 28% { stroke-dasharray: 0.5 40; stroke-dashoffset: -8.25; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 39% { stroke-dasharray: 17 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { stroke-dasharray: 4 40; stroke-dashoffset: -6.5; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { stroke-dasharray: 11 40; stroke-dashoffset: -3; }
}
@keyframes la-mic-audio-lines-mid-r {
  0% { stroke-dasharray: 13 40; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  16%, 28% { stroke-dasharray: 0.5 40; stroke-dashoffset: -8.25; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 39% { stroke-dasharray: 17 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { stroke-dasharray: 4 40; stroke-dashoffset: -6.5; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { stroke-dasharray: 13 40; stroke-dashoffset: -2; }
}
@keyframes la-mic-audio-lines-out {
  0% { stroke-dasharray: 3 40; stroke-dashoffset: -5.5; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  16%, 38% { stroke-dasharray: 0.5 40; stroke-dashoffset: -6.75; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 55% { stroke-dasharray: 14 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72%, 100% { stroke-dasharray: 3 40; stroke-dashoffset: -5.5; }
}
@keyframes la-mic-audio-lines-top-l {
  0% { stroke-dasharray: 2.341 40; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  14%, 23% { stroke-dasharray: .01 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 36% { stroke-dasharray: 3.341 40; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50% { stroke-dasharray: .8 40; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72%, 100% { stroke-dasharray: 2.341 40; }
}
@keyframes la-mic-audio-lines-top-r {
  0%, 23% { stroke-dasharray: .341 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 36% { stroke-dasharray: 3.341 40; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 100% { stroke-dasharray: .341 40; }
}
@keyframes la-mic-audio-lines-bar {
  0% { opacity: 1; }
  2%, 88.9% { opacity: 0; }
  89%, 100% { opacity: 1; }
}
@keyframes la-mic-audio-lines-bars {
  0% { opacity: 0; }
  2%, 88.9% { opacity: 1; }
  89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mic-audio-lines .la-mic-audio-lines__fx-level, .la-mic-audio-lines .la-mic-audio-lines__bar, .la-mic-audio-lines .la-mic-audio-lines__fx-top-l, .la-mic-audio-lines .la-mic-audio-lines__fx-top-r, .la-mic-audio-lines .la-mic-audio-lines__fx-mid-l, .la-mic-audio-lines .la-mic-audio-lines__fx-mid-r, .la-mic-audio-lines .la-mic-audio-lines__fx-out { animation: none !important; } }
`

export function MicAudioLinesIcon({ size = 24, animate, className, ...props }: MicAudioLinesIconProps) {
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
      className={`la-mic-audio-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mic-audio-lines__bar">
        <path d="M10 3v2.341" />
        <path d="M14 5v.341" />
        <path d="M18 5v13" />
        <path d="M2 10v3" />
        <path d="M22 10v3" />
        <path d="M6 6v11" />
      </g>
      {/* longer copies of the bars, dashed down to the real lengths, so they can grow without stretching their caps */}
      <path className="la-mic-audio-lines__fx-top-l" d="M10 5.341V2" />
      <path className="la-mic-audio-lines__fx-top-r" d="M14 5.341V2" />
      <path className="la-mic-audio-lines__fx-mid-l" d="M6 3v17" />
      <path className="la-mic-audio-lines__fx-mid-r" d="M18 3v17" />
      <path className="la-mic-audio-lines__fx-out" d="M2 4.5v14" />
      <path className="la-mic-audio-lines__fx-out" d="M22 4.5v14" />
      <path d="M12 17v4" />
      <path d="M9 21h6" />
      <rect width="4" height="8" x="10" y="9" rx="2" />
      <path className="la-mic-audio-lines__fx-level" pathLength={1} strokeWidth={3} d="M12 15v-4" />
    </svg>
  )
}

export default MicAudioLinesIcon
