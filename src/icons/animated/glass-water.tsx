import { useId, type SVGProps } from 'react'

export interface GlassWaterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A refill: the water is drunk down to the bottom in one go, then a stream pours into the glass and it fills up, dark and
// rolling, past where it was, and settles back.
const css = `
.la-glass-water .la-glass-water__fx-water { opacity: 0; }
.la-glass-water .la-glass-water__fx-water-body { opacity: 0; }
.la-glass-water .la-glass-water__fx-stream { opacity: 0; }
.la-glass-water:hover .la-glass-water__level, .la-glass-water.la-on .la-glass-water__level { animation: la-glass-water-level 1.2s both; }
.la-glass-water:hover .la-glass-water__fx-water, .la-glass-water.la-on .la-glass-water__fx-water { animation: la-glass-water-fx-water 1.2s both; }
.la-glass-water:hover .la-glass-water__rise, .la-glass-water.la-on .la-glass-water__rise { animation: la-glass-water-rise 1.2s both; }
.la-glass-water:hover .la-glass-water__roll, .la-glass-water.la-on .la-glass-water__roll { animation: la-glass-water-roll 1.2s both; }
.la-glass-water:hover .la-glass-water__fx-water-body, .la-glass-water.la-on .la-glass-water__fx-water-body { animation: la-glass-water-fx-water-body 1.2s both; }
.la-glass-water:hover .la-glass-water__fx-stream, .la-glass-water.la-on .la-glass-water__fx-stream { animation: la-glass-water-fx-stream 1.2s both; }
@keyframes la-glass-water-level {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  94.17% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-glass-water-fx-water {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  94.17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-glass-water-rise {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: translateY(8.6px); }
  24.17% { transform: translateY(8.6px); animation-timing-function: cubic-bezier(.3, .1, .5, 1); }
  65.83% { transform: translateY(-4px); }
  75.83% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-glass-water-roll {
  0% { transform: none; animation-timing-function: linear; }
  90.83% { transform: translateX(-24px); }
  94.17% { transform: translateX(-24px); animation-timing-function: steps(1, end); }
  94.25% { transform: none; }
  100% { transform: none; }
}
@keyframes la-glass-water-fx-water-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-glass-water-fx-stream {
  0% { opacity: 0; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  17.5% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { opacity: 1; transform: none; }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.83% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  65.92% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-glass-water .la-glass-water__level, .la-glass-water .la-glass-water__fx-water, .la-glass-water .la-glass-water__rise, .la-glass-water .la-glass-water__roll, .la-glass-water .la-glass-water__fx-water-body, .la-glass-water .la-glass-water__fx-stream { animation: none !important; } }
`

export function GlassWaterIcon({ size = 24, animate, className, ...props }: GlassWaterIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-glass-water${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-glass-water-glass-${id}`}><path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" /></clipPath>
      </defs>
      <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
      <path className="la-glass-water__level" d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
      <g clipPath={`url(#la-glass-water-glass-${id})`}>
        <g className="la-glass-water__fx-water">
          <path className="la-glass-water__fx-stream" d="M12 4v20" strokeLinecap="butt" strokeWidth={2.5} />
          <g className="la-glass-water__rise">
            <g className="la-glass-water__roll">
              <path className="la-glass-water__fx-water-body" fill="currentColor" stroke="none" d="M-6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0V40H-6z" />
              <path className="la-glass-water__fx-water-wave" d="M-6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default GlassWaterIcon
