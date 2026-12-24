import { type SVGProps } from 'react'

export interface MessageSquareLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// End-to-end encrypted: the lock opens and the message can be read; then it snaps shut and fills up, and as the
// words are wiped away from left to right secret dots take their place. In the end the dots draw in and the lock
// drains.
const css = `
.la-message-square-lock .la-message-square-lock__shackle { transform-box: view-box; transform-origin: 16px 15px; }
.la-message-square-lock .la-message-square-lock__fx-body { transform-box: view-box; transform-origin: 18px 20px; }
.la-message-square-lock .la-message-square-lock__fx-d0, .la-message-square-lock .la-message-square-lock__fx-d1, .la-message-square-lock .la-message-square-lock__fx-d2, .la-message-square-lock .la-message-square-lock__fx-d3, .la-message-square-lock .la-message-square-lock__fx-d4 { transform-box: fill-box; transform-origin: center; }
.la-message-square-lock .la-message-square-lock__fx-leg, .la-message-square-lock .la-message-square-lock__fx-l1, .la-message-square-lock .la-message-square-lock__fx-l2, .la-message-square-lock .la-message-square-lock__fx-body, .la-message-square-lock .la-message-square-lock__fx-d0, .la-message-square-lock .la-message-square-lock__fx-d1, .la-message-square-lock .la-message-square-lock__fx-d2, .la-message-square-lock .la-message-square-lock__fx-d3, .la-message-square-lock .la-message-square-lock__fx-d4 { opacity: 0; }
.la-message-square-lock:hover .la-message-square-lock__shackle, .la-message-square-lock.la-on .la-message-square-lock__shackle { animation: la-message-square-lock-shackle 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-leg, .la-message-square-lock.la-on .la-message-square-lock__fx-leg { animation: la-message-square-lock-leg 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-l1, .la-message-square-lock.la-on .la-message-square-lock__fx-l1 { animation: la-message-square-lock-l1 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-l2, .la-message-square-lock.la-on .la-message-square-lock__fx-l2 { animation: la-message-square-lock-l2 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d0, .la-message-square-lock.la-on .la-message-square-lock__fx-d0 { animation: la-message-square-lock-d0 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d1, .la-message-square-lock.la-on .la-message-square-lock__fx-d1 { animation: la-message-square-lock-d1 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d2, .la-message-square-lock.la-on .la-message-square-lock__fx-d2 { animation: la-message-square-lock-d2 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d3, .la-message-square-lock.la-on .la-message-square-lock__fx-d3 { animation: la-message-square-lock-d3 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-d4, .la-message-square-lock.la-on .la-message-square-lock__fx-d4 { animation: la-message-square-lock-d4 1.1s both; }
.la-message-square-lock:hover .la-message-square-lock__fx-body, .la-message-square-lock.la-on .la-message-square-lock__fx-body { animation: la-message-square-lock-body 1.1s both; }
@keyframes la-message-square-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  13.64% { transform: translateY(-1.3px) rotate(-20deg); animation-timing-function: linear; }
  40% { transform: translateY(-1.3px) rotate(-20deg); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  49.09%, 100% { transform: none; }
}
@keyframes la-message-square-lock-leg {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  49.09%, 100% { opacity: 0; }
}
@keyframes la-message-square-lock-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  25.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  63.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  63.73%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-square-lock-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  31.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  53.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  67.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  67.36%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-square-lock-d0 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  45.45% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  55.45% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  89.18%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-lock-d1 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  51.82% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  61.82% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.36% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  91.45%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-lock-d2 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  58.18% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  68.18% { opacity: 1; transform: none; animation-timing-function: linear; }
  81.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  93.73%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-lock-d3 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  54.55% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  64.55% { opacity: 1; transform: none; animation-timing-function: linear; }
  84.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.91% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-lock-d4 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  60.91% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  70.91% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.18% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  98.27%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-lock-body {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.18% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-lock .la-message-square-lock__shackle, .la-message-square-lock .la-message-square-lock__fx-leg, .la-message-square-lock .la-message-square-lock__fx-l1, .la-message-square-lock .la-message-square-lock__fx-l2, .la-message-square-lock .la-message-square-lock__fx-d0, .la-message-square-lock .la-message-square-lock__fx-d1, .la-message-square-lock .la-message-square-lock__fx-d2, .la-message-square-lock .la-message-square-lock__fx-d3, .la-message-square-lock .la-message-square-lock__fx-d4, .la-message-square-lock .la-message-square-lock__fx-body { animation: none !important; } }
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
      <path d="M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10" />
      <path className="la-message-square-lock__fx-leg" d="M16 15v-2" />
      <path className="la-message-square-lock__shackle" d="M20 15v-2a2 2 0 0 0-4 0v2" />
      <rect x="14" y="15" width="8" height="5" rx="1" />
      <rect className="la-message-square-lock__fx-body" x="14" y="15" width="8" height="5" rx="1" fill="currentColor" stroke="none" />
      <path className="la-message-square-lock__fx-l1" pathLength={1} d="M7 8h7" />
      <path className="la-message-square-lock__fx-l2" pathLength={1} d="M7 12h4" />
      <circle className="la-message-square-lock__fx-d0" cx="7" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-message-square-lock__fx-d1" cx="10.6" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-message-square-lock__fx-d2" cx="14.2" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-message-square-lock__fx-d3" cx="7" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-message-square-lock__fx-d4" cx="10.6" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MessageSquareLockIcon
