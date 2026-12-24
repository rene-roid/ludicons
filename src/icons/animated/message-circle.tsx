import type { SVGProps } from 'react'

export interface MessageCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Talking: the bubble pops up out of the tip of its tail, a voice runs through it as four bars rising and falling
// like speech, and dies away. The pop is shared by message-*.
const css = `
.la-message-circle .la-message-circle__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle .la-message-circle__fx-bar-1 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-message-circle .la-message-circle__fx-bar-2 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-message-circle .la-message-circle__fx-bar-3 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-message-circle .la-message-circle__fx-bar-4 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-message-circle:hover .la-message-circle__bubble, .la-message-circle.la-on .la-message-circle__bubble { animation: la-message-circle-bubble 1.05s both; }
.la-message-circle:hover .la-message-circle__fx-bar-1, .la-message-circle.la-on .la-message-circle__fx-bar-1 { animation: la-message-circle-fx-bar-1 1.05s both; }
.la-message-circle:hover .la-message-circle__fx-bar-2, .la-message-circle.la-on .la-message-circle__fx-bar-2 { animation: la-message-circle-fx-bar-2 1.05s both; }
.la-message-circle:hover .la-message-circle__fx-bar-3, .la-message-circle.la-on .la-message-circle__fx-bar-3 { animation: la-message-circle-fx-bar-3 1.05s both; }
.la-message-circle:hover .la-message-circle__fx-bar-4, .la-message-circle.la-on .la-message-circle__fx-bar-4 { animation: la-message-circle-fx-bar-4 1.05s both; }
@keyframes la-message-circle-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.62% { transform: scale(0.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.95%, 100% { transform: none; }
}
@keyframes la-message-circle-fx-bar-1 {
  0%, 12.38% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; stroke-dasharray: 0.364 3; stroke-dashoffset: -0.318; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.05% { transform: none; stroke-dasharray: 0.682 3; stroke-dashoffset: -0.159; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.43% { transform: none; stroke-dasharray: 0.273 3; stroke-dashoffset: -0.364; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.81% { transform: none; stroke-dasharray: 0.545 3; stroke-dashoffset: -0.227; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.29% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95%, 100% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; }
}
@keyframes la-message-circle-fx-bar-2 {
  0%, 17.62% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.9% { transform: none; stroke-dasharray: 0.773 3; stroke-dashoffset: -0.114; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.29% { transform: none; stroke-dasharray: 0.364 3; stroke-dashoffset: -0.318; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; stroke-dasharray: 0.955 3; stroke-dashoffset: -0.023; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.05% { transform: none; stroke-dasharray: 0.364 3; stroke-dashoffset: -0.318; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.52% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.19%, 100% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; }
}
@keyframes la-message-circle-fx-bar-3 {
  0%, 22.86% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.14% { transform: none; stroke-dasharray: 0.455 3; stroke-dashoffset: -0.273; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.52% { transform: none; stroke-dasharray: 0.955 3; stroke-dashoffset: -0.023; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.9% { transform: none; stroke-dasharray: 0.364 3; stroke-dashoffset: -0.318; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.29% { transform: none; stroke-dasharray: 0.773 3; stroke-dashoffset: -0.114; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.76% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; }
}
@keyframes la-message-circle-fx-bar-4 {
  0%, 28.1% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.81% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.38% { transform: none; stroke-dasharray: 0.273 3; stroke-dashoffset: -0.364; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.76% { transform: none; stroke-dasharray: 0.545 3; stroke-dashoffset: -0.227; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.14% { transform: none; stroke-dasharray: 0.682 3; stroke-dashoffset: -0.159; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.52% { transform: none; stroke-dasharray: 0.273 3; stroke-dashoffset: -0.364; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: scale(0); stroke-dasharray: 0.002 3; stroke-dashoffset: -0.499; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle .la-message-circle__bubble, .la-message-circle .la-message-circle__fx-bar-1, .la-message-circle .la-message-circle__fx-bar-2, .la-message-circle .la-message-circle__fx-bar-3, .la-message-circle .la-message-circle__fx-bar-4 { animation: none !important; } }
`

export function MessageCircleIcon({ size = 24, animate, className, ...props }: MessageCircleIconProps) {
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
      className={`la-message-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-message-circle__bubble" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <path className="la-message-circle__fx-bar-1" pathLength={1} d="M7.5 7.6v8.8" />
      <path className="la-message-circle__fx-bar-2" pathLength={1} d="M10.5 7.6v8.8" />
      <path className="la-message-circle__fx-bar-3" pathLength={1} d="M13.5 7.6v8.8" />
      <path className="la-message-circle__fx-bar-4" pathLength={1} d="M16.5 7.6v8.8" />
    </svg>
  )
}

export default MessageCircleIcon
