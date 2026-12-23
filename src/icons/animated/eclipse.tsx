import { type SVGProps, useId } from 'react'

export interface EclipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Totality: the moon slides across until it covers the sun, everything goes black and the corona flickers round it,
// then it moves off the other side, the sun is whole for a moment and the moon bites in again.
const css = `
.la-eclipse .la-eclipse__fx-moon, .la-eclipse .la-eclipse__fx-disc, .la-eclipse .la-eclipse__fx-ray1, .la-eclipse .la-eclipse__fx-ray2 { opacity: 0; }
.la-eclipse:hover .la-eclipse__bite, .la-eclipse.la-on .la-eclipse__bite { animation: la-eclipse-bite-show 1.2s steps(1, end) both; }
.la-eclipse:hover .la-eclipse__sun, .la-eclipse.la-on .la-eclipse__sun { animation: la-eclipse-sun-show 1.2s steps(1, end) both; }
.la-eclipse:hover .la-eclipse__fx-moon, .la-eclipse.la-on .la-eclipse__fx-moon { animation: la-eclipse-fx-moon-show 1.2s steps(1, end) both, la-eclipse-fx-moon 1.2s both; }
.la-eclipse:hover .la-eclipse__fx-disc, .la-eclipse.la-on .la-eclipse__fx-disc { animation: la-eclipse-fx-disc-show 1.2s steps(1, end) both; }
.la-eclipse:hover .la-eclipse__fx-ray1, .la-eclipse.la-on .la-eclipse__fx-ray1 { animation: la-eclipse-fx-ray1-show 1.2s steps(1, end) both; }
.la-eclipse:hover .la-eclipse__fx-ray2, .la-eclipse.la-on .la-eclipse__fx-ray2 { animation: la-eclipse-fx-ray2-show 1.2s steps(1, end) both; }
@keyframes la-eclipse-bite-show {
  0% { opacity: 1; }
  1.67% { opacity: 0; }
  98.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eclipse-sun-show {
  0% { opacity: 1; }
  30.83% { opacity: 0; }
  60.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eclipse-fx-moon-show {
  0% { opacity: 0; }
  1.67% { opacity: 1; }
  30.83% { opacity: 0; }
  60.83% { opacity: 1; }
  98.33% { opacity: 0; }
}
@keyframes la-eclipse-fx-moon {
  0% { transform: none; }
  1.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: translate(-5px, 5px); animation-timing-function: steps(1, end); }
  60.83% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { transform: translate(-17px, 17px); animation-timing-function: steps(1, end); }
  78.33% { transform: translate(7px, -7px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  96.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eclipse-fx-disc-show {
  0% { opacity: 0; }
  30.83% { opacity: 1; }
  60.83% { opacity: 0; }
}
@keyframes la-eclipse-fx-ray1-show {
  0% { opacity: 0; }
  30.83% { opacity: 1; }
  38.33% { opacity: 0; }
  45.83% { opacity: 1; }
  53.33% { opacity: 0; }
}
@keyframes la-eclipse-fx-ray2-show {
  0% { opacity: 0; }
  38.33% { opacity: 1; }
  45.83% { opacity: 0; }
  53.33% { opacity: 1; }
  60.83% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eclipse .la-eclipse__bite, .la-eclipse .la-eclipse__sun, .la-eclipse .la-eclipse__fx-moon, .la-eclipse .la-eclipse__fx-disc, .la-eclipse .la-eclipse__fx-ray1, .la-eclipse .la-eclipse__fx-ray2 { animation: none !important; } }
`

export function EclipseIcon({ size = 24, animate, className, ...props }: EclipseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sunId = `la-eclipse-sun-${uid}`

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
      className={`la-eclipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={sunId}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <circle className="la-eclipse__sun" cx="12" cy="12" r="10" />
      <path className="la-eclipse__bite" d="M12 2a7 7 0 1 0 10 10" />
      <g clipPath={`url(#${sunId})`}>
        <circle className="la-eclipse__fx-moon" cx="17" cy="7" r="7" />
      </g>
      <circle className="la-eclipse__fx-disc" cx="12" cy="12" r="7" fill="currentColor" stroke="none" />
      <path className="la-eclipse__fx-ray1" strokeWidth={1.8} d="M21.2 12L21.7 12M19.97 16.6L21.53 17.5M16.6 19.97L16.85 20.4M12 21.2L12 23M7.4 19.97L7.15 20.4M4.03 16.6L2.47 17.5M2.8 12L2.3 12M4.03 7.4L2.47 6.5M7.4 4.03L7.15 3.6M12 2.8L12 1M16.6 4.03L16.85 3.6M19.97 7.4L21.53 6.5" />
      <path className="la-eclipse__fx-ray2" strokeWidth={1.8} d="M21.2 12L23 12M19.97 16.6L20.4 16.85M16.6 19.97L17.5 21.53M12 21.2L12 21.7M7.4 19.97L6.5 21.53M4.03 16.6L3.6 16.85M2.8 12L1 12M4.03 7.4L3.6 7.15M7.4 4.03L6.5 2.47M12 2.8L12 2.3M16.6 4.03L17.5 2.47M19.97 7.4L20.4 7.15" />
    </svg>
  )
}

export default EclipseIcon
