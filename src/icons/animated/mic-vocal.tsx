import type { SVGProps } from 'react'

export interface MicVocalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Singing: a note, then a pair of notes, fly into the head and fill it, half way and then right up, and the full voice
// bursts out in waves on both sides and runs down through the handle and out along the cable as a fat pulse.
const css = `
.la-mic-vocal .la-mic-vocal__head { transform-box: view-box; transform-origin: 16px 7px; }
.la-mic-vocal .la-mic-vocal__fx-note-1, .la-mic-vocal .la-mic-vocal__fx-note-2 { transform-origin: 0 0; }
.la-mic-vocal .la-mic-vocal__fx-level, .la-mic-vocal .la-mic-vocal__fx-grip, .la-mic-vocal .la-mic-vocal__fx-pulse, .la-mic-vocal .la-mic-vocal__fx-note-1, .la-mic-vocal .la-mic-vocal__fx-note-2, .la-mic-vocal .la-mic-vocal__fx-near, .la-mic-vocal .la-mic-vocal__fx-far { opacity: 0; }
.la-mic-vocal:hover .la-mic-vocal__fx-note-1, .la-mic-vocal.la-on .la-mic-vocal__fx-note-1 { animation: la-mic-vocal-note-1 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-note-2, .la-mic-vocal.la-on .la-mic-vocal__fx-note-2 { animation: la-mic-vocal-note-2 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-level, .la-mic-vocal.la-on .la-mic-vocal__fx-level { animation: la-mic-vocal-level 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__head, .la-mic-vocal.la-on .la-mic-vocal__head { animation: la-mic-vocal-head 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-near, .la-mic-vocal.la-on .la-mic-vocal__fx-near { animation: la-mic-vocal-near 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-far, .la-mic-vocal.la-on .la-mic-vocal__fx-far { animation: la-mic-vocal-far 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-grip, .la-mic-vocal.la-on .la-mic-vocal__fx-grip { animation: la-mic-vocal-grip 1.2s both; }
.la-mic-vocal:hover .la-mic-vocal__fx-pulse, .la-mic-vocal.la-on .la-mic-vocal__fx-pulse { animation: la-mic-vocal-pulse 1.2s both; }
@keyframes la-mic-vocal-note-1 {
  0% { opacity: 0; transform: translate(4.6px, 5.6px) scale(.4); animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: translate(4.6px, 5.6px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.7% { opacity: 1; transform: translate(4.6px, 5px) scale(1); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  19.2% { opacity: 1; transform: translate(12.5px, 6.8px) scale(.45); animation-timing-function: steps(1, end); }
  19.6% { opacity: 0; transform: translate(12.5px, 6.8px) scale(.45); }
  100% { opacity: 0; transform: translate(12.5px, 6.8px) scale(.45); }
}
@keyframes la-mic-vocal-note-2 {
  0% { opacity: 0; transform: translate(4.9px, 6px) scale(.4); animation-timing-function: steps(1, end); }
  16.7% { opacity: 1; transform: translate(4.9px, 6px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { opacity: 1; transform: translate(4.9px, 5.4px) scale(1); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  38.3% { opacity: 1; transform: translate(12.5px, 6.8px) scale(.45); animation-timing-function: steps(1, end); }
  38.8% { opacity: 0; transform: translate(12.5px, 6.8px) scale(.45); }
  100% { opacity: 0; transform: translate(12.5px, 6.8px) scale(.45); }
}
@keyframes la-mic-vocal-level {
  0% { opacity: 0; clip-path: inset(100% 0 0 0); animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; clip-path: inset(100% 0 0 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.7% { opacity: 1; clip-path: inset(50% 0 0 0); animation-timing-function: steps(1, end); }
  38.3% { opacity: 1; clip-path: inset(50% 0 0 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.3% { opacity: 1; clip-path: inset(0% 0 0 0); animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; clip-path: inset(0% 0 0 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.8% { opacity: 1; clip-path: inset(100% 0 0 0); animation-timing-function: steps(1, end); }
  91.3% { opacity: 0; clip-path: inset(100% 0 0 0); }
  100% { opacity: 0; clip-path: inset(100% 0 0 0); }
}
@keyframes la-mic-vocal-head {
  0% { transform: none; }
  38.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.3% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { transform: none; animation-timing-function: steps(1, end); }
  59.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.6% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-mic-vocal-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; animation-timing-function: steps(1, end); }
  55.8% { opacity: 0; animation-timing-function: steps(1, end); }
  64.2% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-mic-vocal-far {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.2% { opacity: 1; animation-timing-function: steps(1, end); }
  62.5% { opacity: 0; animation-timing-function: steps(1, end); }
  70.8% { opacity: 1; animation-timing-function: steps(1, end); }
  84.2% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-mic-vocal-grip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.2% { opacity: 1; animation-timing-function: steps(1, end); }
  58.3% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-mic-vocal-pulse {
  0% { opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: -.8; animation-timing-function: cubic-bezier(.4, .2, .6, .9); }
  77.5% { opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  77.9% { opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mic-vocal .la-mic-vocal__fx-note-1, .la-mic-vocal .la-mic-vocal__fx-note-2, .la-mic-vocal .la-mic-vocal__fx-level, .la-mic-vocal .la-mic-vocal__head, .la-mic-vocal .la-mic-vocal__fx-near, .la-mic-vocal .la-mic-vocal__fx-far, .la-mic-vocal .la-mic-vocal__fx-grip, .la-mic-vocal .la-mic-vocal__fx-pulse { animation: none !important; } }
`

export function MicVocalIcon({ size = 24, animate, className, ...props }: MicVocalIconProps) {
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
      className={`la-mic-vocal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2s-2.775-3.369-1.5-4.5" />
      <path className="la-mic-vocal__fx-pulse" pathLength={1} strokeWidth={4} d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2s-2.775-3.369-1.5-4.5" />
      <path className="la-mic-vocal__fx-grip" fill="currentColor" d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12z" />
      <path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" />
      <g className="la-mic-vocal__head">
        <circle cx="16" cy="7" r="5" />
        <circle className="la-mic-vocal__fx-level" cx="16" cy="7" r="5" fill="currentColor" />
      </g>
      <g className="la-mic-vocal__fx-near">
        <path className="la-mic-vocal__fx-near-a" d="M7.48 8.2A8.6 8.6 0 0 1 9.04 1.95" />
        <path className="la-mic-vocal__fx-near-b" d="M22.87 12.18A8.6 8.6 0 0 1 18.66 15.18" />
      </g>
      <g className="la-mic-vocal__fx-far">
        <path className="la-mic-vocal__fx-far-a" d="M3.92 8.7A12.2 12.2 0 0 1 5.03 1.65" />
        <path className="la-mic-vocal__fx-far-b" d="M22.82 17.11A12.2 12.2 0 0 1 18.95 18.84" />
      </g>
      <path className="la-mic-vocal__fx-note-1" d="M-2.1 2.7a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0-1.9 0M-.2 2.7V-3.4c.2 1.8 3 1.9 3 4.4" />
      <path className="la-mic-vocal__fx-note-2" d="M-3.1 2.2a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M1.1 1.4a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0M-1.3 2.2V-2.7l4.2-.8V1.4" />
    </svg>
  )
}

export default MicVocalIcon
