import { useId, type SVGProps } from 'react'

export interface BowlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Near miss: the ball rocks back a little, then rolls hard into the pin, its finger holes turning a whole turn
// (they pass behind the pin, masked by its silhouette, which teeters with it); the pin is knocked up onto its
// right base corner, teeters, rocks back over onto its left corner and back, and stays up, while the ball
// rebounds to its spot. Two nested groups carry the pin, one tipping it about each base corner, so it always
// rocks on a corner and never sinks through the floor.
const css = `
.la-bowling__holes { transform-box: view-box; transform-origin: 10px 14px; }
.la-bowling__tip-r { transform-box: view-box; transform-origin: 20px 22px; }
.la-bowling__tip-l { transform-box: view-box; transform-origin: 16px 22px; }
.la-bowling:hover .la-bowling__ball, .la-bowling.la-on .la-bowling__ball { animation: la-bowling-roll 1.15s both; }
.la-bowling:hover .la-bowling__holes, .la-bowling.la-on .la-bowling__holes { animation: la-bowling-spin 1.15s both; }
.la-bowling:hover .la-bowling__tip-r, .la-bowling.la-on .la-bowling__tip-r { animation: la-bowling-teeter-r 1.15s both; }
.la-bowling:hover .la-bowling__tip-l, .la-bowling.la-on .la-bowling__tip-l { animation: la-bowling-teeter-l 1.15s both; }
@keyframes la-bowling-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  20% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  40.87% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  78.26%, 100% { transform: none; }
}
@keyframes la-bowling-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  20% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  40.87% { transform: rotate(290deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  78.26% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-bowling-teeter-r {
  0%, 40.43% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  50.43% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 72.17% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  79.13% { transform: rotate(1.8deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  87.83%, 100% { transform: none; }
}
@keyframes la-bowling-teeter-l {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  66.09% { transform: rotate(-3.5deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bowling .la-bowling__ball, .la-bowling .la-bowling__holes, .la-bowling .la-bowling__tip-r, .la-bowling .la-bowling__tip-l { animation: none !important; } }
`

export function BowlingIcon({ size = 24, animate, className, ...props }: BowlingIconProps) {
  const maskId = `la-bowling-pin-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-bowling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the holes roll behind the pin: everything but the pin's silhouette (and its outline), teetering with it */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <g className="la-bowling__tip-r">
            <g className="la-bowling__tip-l">
              <path d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" fill="#000" stroke="#000" strokeWidth={4} />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-bowling__ball">
        <g mask={`url(#${maskId})`}>
          <g className="la-bowling__holes">
            <path d="M10 14h.01" />
            <path d="M6 13h.01" />
            <path d="M9 10h.01" />
          </g>
        </g>
        <path d="M11.09 6.07a8 8 0 1 0 .32 15.81" />
      </g>
      <g className="la-bowling__tip-r">
        <g className="la-bowling__tip-l">
          <path d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" />
          <path d="M16 9h4" />
        </g>
      </g>
    </svg>
  )
}

export default BowlingIcon
