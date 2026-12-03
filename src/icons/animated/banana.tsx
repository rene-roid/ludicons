import type { SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Banana launcher: the banana crouches, then is fired up and away, spinning end over end and shrinking into
// the distance so it never crosses the frame edge. A fresh one sprouts from the stem point, swinging as it
// grows, swells a touch past full size and settles. The launched banana and the new one are the same paths:
// they swap places while both are too small to see.
const css = `
.la-banana .la-banana__crouch { transform-box: view-box; transform-origin: 12px 22px; }
.la-banana .la-banana__fly { transform-box: view-box; transform-origin: 12px 12px; }
.la-banana .la-banana__grow { transform-box: view-box; transform-origin: 13px 3px; }
.la-banana:hover .la-banana__crouch, .la-banana.la-on .la-banana__crouch { animation: la-banana-crouch 1.2s both; }
.la-banana:hover .la-banana__fly, .la-banana.la-on .la-banana__fly { animation: la-banana-fly 1.2s both; }
.la-banana:hover .la-banana__grow, .la-banana.la-on .la-banana__grow { animation: la-banana-grow 1.2s both; }
@keyframes la-banana-crouch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: scale(1.04, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: scale(.95, 1.08); animation-timing-function: ease-out; }
  26%, 100% { transform: none; }
}
@keyframes la-banana-fly {
  0%, 15% { opacity: 1; transform: none; animation-timing-function: linear; }
  21% { opacity: 1; transform: translate(1.6px, -1.8px) rotate(45deg) scale(.55); animation-timing-function: cubic-bezier(.3, .6, .5, 1); }
  31% { opacity: 1; transform: translate(4.6px, -5.4px) rotate(170deg) scale(.24); animation-timing-function: ease-in; }
  38% { opacity: 0; transform: translate(6px, -7px) rotate(240deg) scale(.1); animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 1; transform: none; }
}
@keyframes la-banana-grow {
  0%, 39% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: scale(.01) rotate(-25deg); animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  56% { transform: scale(.7) rotate(9deg); animation-timing-function: ease-in-out; }
  66% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  74% { transform: scale(.97); animation-timing-function: ease-in-out; }
  82% { transform: scale(1.01); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__crouch, .la-banana .la-banana__fly, .la-banana .la-banana__grow { animation: none !important; } }
`

export function BananaIcon({ size = 24, animate, className, ...props }: BananaIconProps) {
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
      className={`la-banana${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banana__crouch">
        <g className="la-banana__fly">
          <g className="la-banana__grow">
            <path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
            <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BananaIcon
