import { useId, type SVGProps } from 'react'

export interface CarZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged by lightning: the bolt is sucked back up into the sky along its own zigzag, then strikes down into the
// car, which squats a pixel on its wheels with the hit; charge then pours into the car from the bottom in three gulps
// (car-plug's charge), until the whole car is solid round the bolt (the wheels' hubs stay clear); it holds, then
// drains.
const css = `
.la-car-zap .la-car-zap__fx-level { opacity: 0; }
.la-car-zap:hover .la-car-zap__bolt, .la-car-zap.la-on .la-car-zap__bolt { animation: la-car-zap-bolt 1.3s both, la-car-zap-bolt-on 1.3s steps(1, end) both; }
.la-car-zap:hover .la-car-zap__body, .la-car-zap.la-on .la-car-zap__body { animation: la-car-zap-squat 1.3s both; }
.la-car-zap:hover .la-car-zap__fx-level, .la-car-zap.la-on .la-car-zap__fx-level { animation: la-car-zap-charge 1.3s both, la-car-zap-on 1.3s steps(1, end) both; }
@keyframes la-car-zap-bolt {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-car-zap-bolt-on {
  0% { opacity: 1; }
  12% { opacity: 0; }
  22%, 100% { opacity: 1; }
}
@keyframes la-car-zap-squat {
  0%, 27% { transform: none; animation-timing-function: steps(1, end); }
  27.1%, 33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 100% { transform: none; }
}
@keyframes la-car-zap-on {
  0% { opacity: 0; }
  30%, 96% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-car-zap-charge {
  0%, 30% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 43% { transform: translateY(8.3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  53%, 56% { transform: translateY(4.7px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  63% { transform: translateY(1.6px); }
  63.1%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  96%, 100% { transform: translateY(12.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-car-zap .la-car-zap__bolt, .la-car-zap .la-car-zap__body, .la-car-zap .la-car-zap__fx-level { animation: none !important; } }
`

export function CarZapIcon({ size = 24, animate, className, ...props }: CarZapIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-car-zap-body-${uid}`
  const boltId = `la-car-zap-bolt-${uid}`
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
      className={`la-car-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the inside of the car: the outline, and car's roof over the gap (out to the stroke's outer edge), round the wheels' hubs */}
        <clipPath id={bodyId}>
          <path d="M6 7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4a1 1 0 0 0 1 1h2.5a1.5 1.5 0 0 1 3 0h7a1.5 1.5 0 0 1 3 0H21a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.5-1.9 97 97 0 0 0-3.739-.927L17 9.2l-.28.11-2.2-2.3C13.9 6.4 13 6 12 6H6z" />
        </clipPath>
        {/* the charge keeps a clear rim round the bolt */}
        <mask id={boltId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="m13 2-3 5h4l-3 5" stroke="#000" strokeWidth={4.4} />
        </mask>
      </defs>
      <g className="la-car-zap__body">
        <g mask={`url(#${boltId})`}>
          <g clipPath={`url(#${bodyId})`}>
            <rect className="la-car-zap__fx-level" x="1" y="6" width="22" height="13" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path className="la-car-zap__bolt" pathLength={1} d="m13 2-3 5h4l-3 5" />
        <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.5-1.9 97 97 0 0 0-3.739-.927" />
        <path d="M6 7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4a1 1 0 0 0 1 1h2" />
        <path d="M9 17h6" />
      </g>
      <circle cx="17" cy="17" r="2" />
      <circle cx="7" cy="17" r="2" />
    </svg>
  )
}

export default CarZapIcon
