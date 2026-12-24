import type { SVGProps } from 'react'

export interface MessageSquareLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// End-to-end encrypted: the lock springs open and the message can be read; then it snaps shut, solid, and the same words are nothing
// but a row of secret dots.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-lock .la-message-square-lock__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-lock .la-message-square-lock__shackle { transform-box: view-box; transform-origin: 16px 15px; }
.la-message-square-lock .la-message-square-lock__fx-leg, .la-message-square-lock .la-message-square-lock__fx-l1, .la-message-square-lock .la-message-square-lock__fx-l2 { opacity: 0; }
.la-message-square-lock .la-message-square-lock__fx-d0, .la-message-square-lock .la-message-square-lock__fx-d1, .la-message-square-lock .la-message-square-lock__fx-d2, .la-message-square-lock .la-message-square-lock__fx-d3, .la-message-square-lock .la-message-square-lock__fx-d4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-message-square-lock:hover .la-message-square-lock__bubble, .la-message-square-lock.la-on .la-message-square-lock__bubble { animation: la-message-square-lock-bubble 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__jolt, .la-message-square-lock.la-on .la-message-square-lock__jolt { animation: la-message-square-lock-jolt 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__shackle, .la-message-square-lock.la-on .la-message-square-lock__shackle { animation: la-message-square-lock-shackle 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-leg, .la-message-square-lock.la-on .la-message-square-lock__fx-leg { animation: la-message-square-lock-leg 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__body, .la-message-square-lock.la-on .la-message-square-lock__body { animation: la-message-square-lock-body 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-l1, .la-message-square-lock.la-on .la-message-square-lock__fx-l1 { animation: la-message-square-lock-l1 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-l2, .la-message-square-lock.la-on .la-message-square-lock__fx-l2 { animation: la-message-square-lock-l2 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d0, .la-message-square-lock.la-on .la-message-square-lock__fx-d0 { animation: la-message-square-lock-d0 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d1, .la-message-square-lock.la-on .la-message-square-lock__fx-d1 { animation: la-message-square-lock-d1 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d2, .la-message-square-lock.la-on .la-message-square-lock__fx-d2 { animation: la-message-square-lock-d2 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d3, .la-message-square-lock.la-on .la-message-square-lock__fx-d3 { animation: la-message-square-lock-d3 1.25s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d4, .la-message-square-lock.la-on .la-message-square-lock__fx-d4 { animation: la-message-square-lock-d4 1.25s both; }
@keyframes la-message-square-lock-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-lock-jolt {
  0%, 51.12% { transform: none; animation-timing-function: steps(1, end); }
  51.2% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2%, 100% { transform: none; }
}
@keyframes la-message-square-lock-shackle {
  0%, 7.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6%, 45.6% { transform: translateY(-1.3px) rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.2%, 100% { transform: none; }
}
@keyframes la-message-square-lock-leg {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.6% { opacity: 1; animation-timing-function: steps(1, end); }
  51.2%, 100% { opacity: 0; }
}
@keyframes la-message-square-lock-body {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  51.2% { fill: currentColor; animation-timing-function: steps(1, end); }
  81.6%, 100% { fill: transparent; }
}
@keyframes la-message-square-lock-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4%, 51.12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-lock-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  24.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.2%, 51.12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-lock-d0 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 78.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.6% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.68%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-message-square-lock-d1 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  53.2% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.6%, 80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  88.08%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-message-square-lock-d2 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.6%, 83.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-message-square-lock-d3 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  57.2% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.6%, 85.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.8% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  92.88%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-message-square-lock-d4 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  59.2% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.6%, 88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.2% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-lock .la-message-square-lock__bubble, .la-message-square-lock .la-message-square-lock__jolt, .la-message-square-lock .la-message-square-lock__shackle, .la-message-square-lock .la-message-square-lock__fx-leg, .la-message-square-lock .la-message-square-lock__body, .la-message-square-lock .la-message-square-lock__fx-l1, .la-message-square-lock .la-message-square-lock__fx-l2, .la-message-square-lock .la-message-square-lock__fx-d0, .la-message-square-lock .la-message-square-lock__fx-d1, .la-message-square-lock .la-message-square-lock__fx-d2, .la-message-square-lock .la-message-square-lock__fx-d3, .la-message-square-lock .la-message-square-lock__fx-d4 { animation: none !important; } }
`

export function MessageSquareLockIcon({ size = 24, animate, className, ...props }: MessageSquareLockIconProps) {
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
      className={`la-message-square-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-lock__jolt"><g className="la-message-square-lock__bubble">
        <path d="M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10" />
        <path className="la-message-square-lock__fx-leg" d="M16 15v-2" />
        <path className="la-message-square-lock__shackle" d="M20 15v-2a2 2 0 0 0-4 0v2" />
        <rect className="la-message-square-lock__body" x="14" y="15" width="8" height="5" rx="1" />
        <path className="la-message-square-lock__fx-l1" pathLength={1} d="M6.5 8h6" />
        <path className="la-message-square-lock__fx-l2" pathLength={1} d="M6.5 12h4" />
        <circle className="la-message-square-lock__fx-d0" cx="7" cy="8" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-message-square-lock__fx-d1" cx="10.6" cy="8" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-message-square-lock__fx-d2" cx="14.2" cy="8" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-message-square-lock__fx-d3" cx="7" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-message-square-lock__fx-d4" cx="10.6" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </g></g>
    </svg>
  )
}

export default MessageSquareLockIcon
