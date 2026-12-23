import type { SVGProps } from 'react'

export interface LogInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Barging in: the arrow draws its head back along the shaft, then charges through the doorway and rams the far
// wall of the room, which gives; it holds against it, then backs out to its place.
const css = `
.la-log-in .la-log-in__shaft { transform-box: view-box; transform-origin: 3px 12px; }
.la-log-in:hover .la-log-in__arrow, .la-log-in.la-on .la-log-in__arrow { animation: la-log-in-charge 1.05s both; }
.la-log-in:hover .la-log-in__head, .la-log-in.la-on .la-log-in__head { animation: la-log-in-draw 1.05s both; }
.la-log-in:hover .la-log-in__shaft, .la-log-in.la-on .la-log-in__shaft { animation: la-log-in-squeeze 1.05s both; }
.la-log-in:hover .la-log-in__room, .la-log-in.la-on .la-log-in__room { animation: la-log-in-give 1.05s both; }
@keyframes la-log-in-charge {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 52% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-log-in-draw {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19%, 23% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 100% { transform: none; }
}
@keyframes la-log-in-squeeze {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19%, 23% { transform: scaleX(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 100% { transform: none; }
}
@keyframes la-log-in-give {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 52% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-log-in .la-log-in__arrow, .la-log-in .la-log-in__head, .la-log-in .la-log-in__shaft, .la-log-in .la-log-in__room { animation: none !important; } }
`

export function LogInIcon({ size = 24, animate, className, ...props }: LogInIconProps) {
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
      className={`la-log-in${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-log-in__arrow">
        <path className="la-log-in__head" d="m10 17 5-5-5-5" />
        <path className="la-log-in__shaft" d="M15 12H3" />
      </g>
      <path className="la-log-in__room" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    </svg>
  )
}

export default LogInIcon
