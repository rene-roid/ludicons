import { type SVGProps, useId } from 'react'

export interface FlameIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The fire is alive: it crouches, roars up solid and flickers (the roar of brick-wall-fire), and in the middle of it
// a little fire spirit opens its eyes, looks left and right, blinks and grins at you; then it sinks back into a plain
// flame.
const css = `
.la-flame { overflow: visible; }
.la-flame .la-flame__flame { transform-box: view-box; transform-origin: 12px 22px; }
.la-flame .la-flame__fx-hot { opacity: 0; }
.la-flame .la-flame__gaze { transform-box: view-box; }
.la-flame .la-flame__eyes { transform-box: view-box; transform-origin: 12px 17.2px; }
.la-flame .la-flame__grin { transform-box: view-box; transform-origin: 12px 18.8px; }
.la-flame:hover .la-flame__flame, .la-flame.la-on .la-flame__flame { animation: la-flame-roar 1.35s both; }
.la-flame:hover .la-flame__fx-hot, .la-flame.la-on .la-flame__fx-hot { animation: la-flame-hot 1.35s steps(1, end) both; }
.la-flame:hover .la-flame__level, .la-flame.la-on .la-flame__level { animation: la-flame-level 1.35s both; }
.la-flame:hover .la-flame__gaze, .la-flame.la-on .la-flame__gaze { animation: la-flame-gaze 1.35s both; }
.la-flame:hover .la-flame__eyes, .la-flame.la-on .la-flame__eyes { animation: la-flame-blink 1.35s both; }
.la-flame:hover .la-flame__grin, .la-flame.la-on .la-flame__grin { animation: la-flame-grin 1.35s both; }
@keyframes la-flame-roar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.93% { transform: scale(1.05, .9); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.04% { transform: scale(1.03, 1.2) skewX(4deg); animation-timing-function: ease-in-out; }
  27.41% { transform: scale(1.04, 1.08) skewX(-5deg); animation-timing-function: ease-in-out; }
  37.78% { transform: scale(1.03, 1.18) skewX(4deg); animation-timing-function: ease-in-out; }
  48.15% { transform: scale(1.04, 1.08) skewX(-5deg); animation-timing-function: ease-in-out; }
  58.52% { transform: scale(1.03, 1.18) skewX(4deg); animation-timing-function: ease-in-out; }
  71.11% { transform: scale(1.02, 1.05) skewX(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { transform: none; }
}
@keyframes la-flame-hot {
  0% { opacity: 0; }
  4.44% { opacity: 1; }
  88.89% { opacity: 0; }
}
@keyframes la-flame-level {
  0%, 4.44% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.04%, 72.59% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  88.15%, 100% { transform: none; }
}
@keyframes la-flame-gaze {
  0%, 28.89% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 40% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.93%, 53.33% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52%, 100% { transform: none; }
}
@keyframes la-flame-blink {
  0%, 20% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.93%, 58.52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.74%, 63.7% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67%, 74.81% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.52% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-flame-grin {
  0%, 51.85% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.26%, 74.81% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.52% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flame .la-flame__flame, .la-flame .la-flame__fx-hot, .la-flame .la-flame__level, .la-flame .la-flame__gaze, .la-flame .la-flame__eyes, .la-flame .la-flame__grin { animation: none !important; } }
`

export function FlameIcon({ size = 24, animate, className, ...props }: FlameIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fuelId = `la-flame-fuel-${uid}`
  const faceId = `la-flame-face-${uid}`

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
      className={`la-flame${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={fuelId}>
          <rect className="la-flame__level" x="0" y="23.5" width="24" height="24" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-flame__gaze" fill="#000" stroke="none">
            <g className="la-flame__eyes">
              <ellipse cx="9.1" cy="17.3" rx="1.4" ry="1.7" />
              <ellipse cx="14.9" cy="17.3" rx="1.4" ry="1.7" />
            </g>
            <path className="la-flame__grin" d="M10.300 18.700h3.400a.3.3 0 0 1 .3.3 2 2 0 0 1-4 0 .3.3 0 0 1 .3-.3z" />
          </g>
        </mask>
      </defs>
      <g className="la-flame__flame">
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
        <g clipPath={`url(#${fuelId})`}>
          <path className="la-flame__fx-hot" mask={`url(#${faceId})`} d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default FlameIcon
