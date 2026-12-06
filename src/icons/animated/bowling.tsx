import { useId, type SVGProps } from 'react'

export interface BowlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Strike: the ball rocks back, then rolls hard into the pin (its finger holes turning with it) and rebounds a
// little; the pin is knocked tumbling away down the lane, turning over as it shrinks into the distance up and to
// the right; a beat later the pinsetter puts a fresh pin back on its spot, rising from its base.
// While the pin is away, an __fx rim closes the side of the ball that the pin hides. The rim and the holes sit
// under a mask of the pin's silhouette (on a static group, flying with the pin), so they disappear behind it.
const css = `
.la-bowling__holes { transform-box: view-box; transform-origin: 10px 14px; }
.la-bowling__fly { transform-box: view-box; transform-origin: 18px 13px; }
.la-bowling__fx-rim { opacity: 0; }
.la-bowling:hover .la-bowling__ball, .la-bowling.la-on .la-bowling__ball { animation: la-bowling-roll 1.15s both; }
.la-bowling:hover .la-bowling__holes, .la-bowling.la-on .la-bowling__holes { animation: la-bowling-spin 1.15s both; }
.la-bowling:hover .la-bowling__fly, .la-bowling.la-on .la-bowling__fly { animation: la-bowling-fly 1.15s both; }
.la-bowling:hover .la-bowling__fx-rim, .la-bowling.la-on .la-bowling__fx-rim { animation: la-bowling-rim 1.15s steps(1, end) both; }
@keyframes la-bowling-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  16% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  27% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-bowling-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  16% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  27% { transform: rotate(160deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-bowling-fly {
  0%, 27% { transform: none; animation-timing-function: linear; }
  33% { transform: translate(.6px, -1.6px) rotate(22deg) scale(.7); animation-timing-function: linear; }
  39% { transform: translate(.4px, -4px) rotate(55deg) scale(.38); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  52% { transform: translate(1.4px, -6.5px) rotate(120deg) scale(.04); animation-timing-function: steps(1, end); }
  52.5%, 60% { transform: translateY(9px) scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bowling-rim {
  0%, 27.5% { opacity: 0; }
  28%, 70% { opacity: 1; }
  70.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bowling .la-bowling__ball, .la-bowling .la-bowling__holes, .la-bowling .la-bowling__fly, .la-bowling .la-bowling__fx-rim { animation: none !important; } }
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
        {/* the holes and the rim roll behind the pin: everything but the pin's silhouette (and its outline), flying with it */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <g className="la-bowling__fly">
            <path d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" fill="#000" stroke="#000" strokeWidth={4} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-bowling__ball">
          <g className="la-bowling__holes">
            <path d="M10 14h.01" />
            <path d="M6 13h.01" />
            <path d="M9 10h.01" />
          </g>
          <path className="la-bowling__fx-rim" d="M11.09 6.07a8 8 0 0 1 .32 15.81" />
        </g>
      </g>
      <g className="la-bowling__ball">
        <path d="M11.09 6.07a8 8 0 1 0 .32 15.81" />
      </g>
      <g className="la-bowling__fly">
        <path d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" />
        <path d="M16 9h4" />
      </g>
    </svg>
  )
}

export default BowlingIcon
