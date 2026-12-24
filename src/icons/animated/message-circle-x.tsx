import type { SVGProps } from 'react'

export interface MessageCircleXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bubble is popped: the X winds up, stabs, and the bubble bursts like a balloon, flying off in all directions; the X is left
// hanging there with nothing round it, then dives to where the tail was and a new bubble pops up with it.
const css = `
.la-message-circle-x .la-message-circle-x__x, .la-message-circle-x .la-message-circle-x__ring { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-x .la-message-circle-x__mark { transform-box: fill-box; transform-origin: center; }
.la-message-circle-x .la-message-circle-x__fx-rays { opacity: 0; }
.la-message-circle-x:hover .la-message-circle-x__x, .la-message-circle-x.la-on .la-message-circle-x__x { animation: la-message-circle-x-x 1.2s both; }
.la-message-circle-x:hover .la-message-circle-x__ring, .la-message-circle-x.la-on .la-message-circle-x__ring { animation: la-message-circle-x-ring 1.2s both; }
.la-message-circle-x:hover .la-message-circle-x__mark, .la-message-circle-x.la-on .la-message-circle-x__mark { animation: la-message-circle-x-mark 1.2s both; }
.la-message-circle-x:hover .la-message-circle-x__fx-rays, .la-message-circle-x.la-on .la-message-circle-x__fx-rays { animation: la-message-circle-x-rays 1.2s both; }
@keyframes la-message-circle-x-x {
  0%, 53.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.17% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5%, 100% { transform: none; }
}
@keyframes la-message-circle-x-ring {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  18.33% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  64.17% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-circle-x-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: rotate(-40deg) scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.33% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-message-circle-x-rays {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  45.08%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-x .la-message-circle-x__x, .la-message-circle-x .la-message-circle-x__ring, .la-message-circle-x .la-message-circle-x__mark, .la-message-circle-x .la-message-circle-x__fx-rays { animation: none !important; } }
`

export function MessageCircleXIcon({ size = 24, animate, className, ...props }: MessageCircleXIconProps) {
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
      className={`la-message-circle-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-message-circle-x__ring" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="la-message-circle-x__x">
        <g className="la-message-circle-x__mark">
          <path d="m15 9-6 6" />
          <path d="m9 9 6 6" />
        </g>
      </g>
      <g>
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M12 5.5 12 1" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M16.6 7.4 19.78 4.22" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M18.5 12 23 12" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M16.6 16.6 19.78 19.78" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M12 18.5 12 23" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M7.4 16.6 4.22 19.78" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M5.5 12 1 12" />
        <path className="la-message-circle-x__fx-rays" pathLength={1} d="M7.4 7.4 4.22 4.22" />
      </g>
    </svg>
  )
}

export default MessageCircleXIcon
