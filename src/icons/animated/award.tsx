import { useId, type SVGProps } from 'react'

export interface AwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Third, second... FIRST: the numbers roll up through the medal like a counter, and as the 1 lands the medal turns to
// solid metal with the 1 cut out of it and beams of light around it, then it opens up again from the middle.
const css = `
.la-award .la-award__fx-count, .la-award .la-award__fx-gold, .la-award .la-award__fx-ray { opacity: 0; }
.la-award .la-award__hole { transform-box: view-box; transform-origin: 12px 8px; }
.la-award:hover .la-award__fx-count, .la-award.la-on .la-award__fx-count { animation: la-award-count 1.3s both; }
.la-award:hover .la-award__fx-gold, .la-award.la-on .la-award__fx-gold { animation: la-award-gold 1.3s both; }
.la-award:hover .la-award__hole, .la-award.la-on .la-award__hole { animation: la-award-hole 1.3s both; }
.la-award:hover .la-award__fx-ray, .la-award.la-on .la-award__fx-ray { animation: la-award-ray 1.3s both; }
@keyframes la-award-count {
  0% { opacity: 1; transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { opacity: 1; transform: none; animation-timing-function: linear; }
  22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  32% { opacity: 1; transform: translateY(-10px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  50% { opacity: 1; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  70% { opacity: 0; transform: translateY(-20px); }
  100% { opacity: 0; transform: translateY(-20px); }
}
@keyframes la-award-gold {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-award-hole {
  0% { transform: scale(1); animation-timing-function: linear; }
  50% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  56% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.3); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-award-ray {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; }
}
@media (prefers-reduced-motion: reduce) { .la-award .la-award__fx-count, .la-award .la-award__fx-gold, .la-award .la-award__hole, .la-award .la-award__fx-ray { animation: none !important; } }
`

export function AwardIcon({ size = 24, animate, className, ...props }: AwardIconProps) {
  const id = `la-award-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-award${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-face`}>
          <circle cx="12" cy="8" r="5" />
        </clipPath>
        <mask id={`${id}-gold`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.9} d="M10.6 6.3 12.4 5v6" />
          <circle className="la-award__hole" cx="12" cy="8" r="6.2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-award__hole" cx="12" cy="8" r="6.2" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
      {/* the counter, seen only through the face of the medal, and the solid medal with the 1 cut out */}
      <g mask={`url(#${id}-bare)`}>
        <g clipPath={`url(#${id}-face)`}>
          <g className="la-award__fx-count" strokeWidth={1.7}>
            <path className="la-award__fx-count-3" d="M10.2 5.9C10.5 5.2 11.2 4.9 12 4.9c1.1 0 1.9.6 1.9 1.5S13.1 7.9 11.8 7.9c1.4 0 2.3.6 2.3 1.6s-.9 1.6-2.1 1.6c-1 0-1.7-.4-2-1.1" />
            <path className="la-award__fx-count-2" d="M10.1 16.3c.1-.9.9-1.4 1.9-1.4 1.1 0 1.9.6 1.9 1.6 0 1.7-3.8 2.6-3.8 4.6h4" />
            <path className="la-award__fx-count-1" strokeWidth={1.9} d="M10.6 26.3 12.4 25v6" />
          </g>
        </g>
      </g>
      <g mask={`url(#${id}-gold)`}>
        <circle className="la-award__fx-gold" cx="12" cy="8" r="6" fill="currentColor" stroke="none" />
      </g>
      <path className="la-award__fx-ray" pathLength={1} d="M20.9 8h1.9" />
      <path className="la-award__fx-ray" pathLength={1} d="M3.1 8H1.2" />
      <path className="la-award__fx-ray" pathLength={1} d="M19.3 3l1.5-1.2" />
      <path className="la-award__fx-ray" pathLength={1} d="M4.7 3 3.2 1.8" />
      <path className="la-award__fx-ray" pathLength={1} d="M19.3 13l1.5 1.2" />
      <path className="la-award__fx-ray" pathLength={1} d="M4.7 13l-1.5 1.2" />
    </svg>
  )
}

export default AwardIcon
