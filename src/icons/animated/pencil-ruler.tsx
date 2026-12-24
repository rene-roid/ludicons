import { type SVGProps, useId } from 'react'

export interface PencilRulerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marking the scale: the pencil is lifted off, the ruler underneath is whole and blank, and the pencil hops down its edge
// and strikes in the marks one, two, three, four; then it lies back down across the ruler.
const css = `
.la-pencil-ruler .la-pencil-ruler__pencil, .la-pencil-ruler .la-pencil-ruler__hole { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-ruler .la-pencil-ruler__fx-ruler, .la-pencil-ruler .la-pencil-ruler__fx-tick-1, .la-pencil-ruler .la-pencil-ruler__fx-tick-2, .la-pencil-ruler .la-pencil-ruler__fx-tick-3, .la-pencil-ruler .la-pencil-ruler__fx-tick-4 { opacity: 0; }
.la-pencil-ruler:hover .la-pencil-ruler__pencil, .la-pencil-ruler.la-on .la-pencil-ruler__pencil { animation: la-pencil-ruler-pencil 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__hole, .la-pencil-ruler.la-on .la-pencil-ruler__hole { animation: la-pencil-ruler-hole 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__ruler, .la-pencil-ruler.la-on .la-pencil-ruler__ruler { animation: la-pencil-ruler-ruler 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__fx-ruler, .la-pencil-ruler.la-on .la-pencil-ruler__fx-ruler { animation: la-pencil-ruler-fx-ruler 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__fx-tick-1, .la-pencil-ruler.la-on .la-pencil-ruler__fx-tick-1 { animation: la-pencil-ruler-tick-1 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__fx-tick-2, .la-pencil-ruler.la-on .la-pencil-ruler__fx-tick-2 { animation: la-pencil-ruler-tick-2 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__fx-tick-3, .la-pencil-ruler.la-on .la-pencil-ruler__fx-tick-3 { animation: la-pencil-ruler-tick-3 1.2s both; }
.la-pencil-ruler:hover .la-pencil-ruler__fx-tick-4, .la-pencil-ruler.la-on .la-pencil-ruler__fx-tick-4 { animation: la-pencil-ruler-tick-4 1.2s both; }
@keyframes la-pencil-ruler-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  2.8% { transform: translate(0.69px, -1.73px) rotate(3.4deg) scale(0.943); stroke-width: 2.07px; animation-timing-function: linear; }
  5.7% { transform: translate(2.32px, -5.84px) rotate(11.6deg) scale(0.791); stroke-width: 2.33px; animation-timing-function: linear; }
  8.5% { transform: translate(4.28px, -10.76px) rotate(21.4deg) scale(0.644); stroke-width: 2.65px; animation-timing-function: linear; }
  11.3% { transform: translate(5.91px, -14.87px) rotate(29.6deg) scale(0.507); stroke-width: 3.15px; animation-timing-function: linear; }
  14.2% { transform: translate(6.6px, -16.6px) rotate(33deg) scale(0.45); stroke-width: 3.44px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.6% { transform: translate(5.7px, -15.7px) rotate(33deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: linear; }
  22.5% { transform: translate(7.82px, -15.48px) rotate(22.5deg) scale(0.389); stroke-width: 3.99px; animation-timing-function: linear; }
  25.4% { transform: translate(9.93px, -13.27px) rotate(12deg) scale(0.436); stroke-width: 3.55px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.8% { transform: translate(9.03px, -12.37px) rotate(12deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: linear; }
  33.8% { transform: translate(11.15px, -12.15px) rotate(0deg) scale(0.408); stroke-width: 3.8px; animation-timing-function: linear; }
  36.7% { transform: translate(13.27px, -9.93px) rotate(-12deg) scale(0.436); stroke-width: 3.55px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.1% { transform: translate(12.37px, -9.03px) rotate(-12deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: linear; }
  45% { transform: translate(14.48px, -8.82px) rotate(-22.5deg) scale(0.459); stroke-width: 3.37px; animation-timing-function: linear; }
  47.9% { transform: translate(16.6px, -6.6px) rotate(-33deg) scale(0.45); stroke-width: 3.44px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { transform: translate(15.7px, -5.7px) rotate(-33deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: linear; }
  58.3% { transform: translate(16.6px, -7px) rotate(-35deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  66.7% { transform: translate(16.6px, -7px) rotate(-35deg) scale(0.47); stroke-width: 3.3px; animation-timing-function: linear; }
  69.9% { transform: translate(15.89px, -6.7px) rotate(-33.5deg) scale(0.493); stroke-width: 3.18px; animation-timing-function: linear; }
  73.1% { transform: translate(14.01px, -5.91px) rotate(-29.5deg) scale(0.553); stroke-width: 2.93px; animation-timing-function: linear; }
  76.4% { transform: translate(11.35px, -4.79px) rotate(-23.9deg) scale(0.618); stroke-width: 2.74px; animation-timing-function: linear; }
  79.6% { transform: translate(8.3px, -3.5px) rotate(-17.5deg) scale(0.7); stroke-width: 2.53px; animation-timing-function: linear; }
  82.8% { transform: translate(5.25px, -2.21px) rotate(-11.1deg) scale(0.8); stroke-width: 2.32px; animation-timing-function: linear; }
  86% { transform: translate(2.59px, -1.09px) rotate(-5.5deg) scale(0.906); stroke-width: 2.13px; animation-timing-function: linear; }
  89.3% { transform: translate(0.71px, -0.3px) rotate(-1.5deg) scale(0.977); stroke-width: 2.03px; animation-timing-function: linear; }
  92.5% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-ruler-hole {
  0% { transform: none; animation-timing-function: linear; }
  2.8% { transform: translate(0.69px, -1.73px) rotate(3.4deg) scale(0.943); animation-timing-function: linear; }
  5.7% { transform: translate(2.32px, -5.84px) rotate(11.6deg) scale(0.791); animation-timing-function: linear; }
  8.5% { transform: translate(4.28px, -10.76px) rotate(21.4deg) scale(0.644); animation-timing-function: linear; }
  11.3% { transform: translate(5.91px, -14.87px) rotate(29.6deg) scale(0.507); animation-timing-function: linear; }
  14.2% { transform: translate(6.6px, -16.6px) rotate(33deg) scale(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.6% { transform: translate(5.7px, -15.7px) rotate(33deg) scale(0.47); animation-timing-function: linear; }
  22.5% { transform: translate(7.82px, -15.48px) rotate(22.5deg) scale(0.389); animation-timing-function: linear; }
  25.4% { transform: translate(9.93px, -13.27px) rotate(12deg) scale(0.436); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.8% { transform: translate(9.03px, -12.37px) rotate(12deg) scale(0.47); animation-timing-function: linear; }
  33.8% { transform: translate(11.15px, -12.15px) rotate(0deg) scale(0.408); animation-timing-function: linear; }
  36.7% { transform: translate(13.27px, -9.93px) rotate(-12deg) scale(0.436); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.1% { transform: translate(12.37px, -9.03px) rotate(-12deg) scale(0.47); animation-timing-function: linear; }
  45% { transform: translate(14.48px, -8.82px) rotate(-22.5deg) scale(0.459); animation-timing-function: linear; }
  47.9% { transform: translate(16.6px, -6.6px) rotate(-33deg) scale(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { transform: translate(15.7px, -5.7px) rotate(-33deg) scale(0.47); animation-timing-function: linear; }
  58.3% { transform: translate(16.6px, -7px) rotate(-35deg) scale(0.47); animation-timing-function: steps(1, end); }
  66.7% { transform: translate(16.6px, -7px) rotate(-35deg) scale(0.47); animation-timing-function: linear; }
  69.9% { transform: translate(15.89px, -6.7px) rotate(-33.5deg) scale(0.493); animation-timing-function: linear; }
  73.1% { transform: translate(14.01px, -5.91px) rotate(-29.5deg) scale(0.553); animation-timing-function: linear; }
  76.4% { transform: translate(11.35px, -4.79px) rotate(-23.9deg) scale(0.618); animation-timing-function: linear; }
  79.6% { transform: translate(8.3px, -3.5px) rotate(-17.5deg) scale(0.7); animation-timing-function: linear; }
  82.8% { transform: translate(5.25px, -2.21px) rotate(-11.1deg) scale(0.8); animation-timing-function: linear; }
  86% { transform: translate(2.59px, -1.09px) rotate(-5.5deg) scale(0.906); animation-timing-function: linear; }
  89.3% { transform: translate(0.71px, -0.3px) rotate(-1.5deg) scale(0.977); animation-timing-function: linear; }
  92.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pencil-ruler-ruler {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  92.5% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-pencil-ruler-fx-ruler {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  92.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-pencil-ruler-tick-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.5% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.9% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.2% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.6% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-ruler-tick-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.4% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.8% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.3% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.8% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-ruler-tick-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.7% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.3% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.8% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-ruler-tick-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.5% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.9% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  47.9% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-ruler .la-pencil-ruler__pencil, .la-pencil-ruler .la-pencil-ruler__hole, .la-pencil-ruler .la-pencil-ruler__ruler, .la-pencil-ruler .la-pencil-ruler__fx-ruler, .la-pencil-ruler .la-pencil-ruler__fx-tick-1, .la-pencil-ruler .la-pencil-ruler__fx-tick-2, .la-pencil-ruler .la-pencil-ruler__fx-tick-3, .la-pencil-ruler .la-pencil-ruler__fx-tick-4 { animation: none !important; } }
`

export function PencilRulerIcon({ size = 24, animate, className, ...props }: PencilRulerIconProps) {
  const id = `la-pencil-ruler-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-pencil-ruler${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the pencil lies on top: what is under it is cut away, wherever it goes */}
        <mask id={`${id}-under`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-pencil-ruler__hole" fill="#000" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        </mask>
      </defs>
      <g className="la-pencil-ruler__ruler">
        <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
        <path d="m8 6 2-2" />
        <path d="m18 16 2-2" />
        <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
      </g>
      <g mask={`url(#${id}-under)`}>
        <path className="la-pencil-ruler__fx-ruler" d="M8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L15.3 21.3c.94.94 2.46.94 3.4 0l2.6-2.6c.94-.94.94-2.46 0-3.4z" />
        <path className="la-pencil-ruler__fx-tick-1" pathLength={1} d="M10 4l-2 2" />
        <path className="la-pencil-ruler__fx-tick-2" pathLength={1} d="M13.33 7.33l-2 2" />
        <path className="la-pencil-ruler__fx-tick-3" pathLength={1} d="M16.67 10.67l-2 2" />
        <path className="la-pencil-ruler__fx-tick-4" pathLength={1} d="M20 14l-2 2" />
      </g>
      <g className="la-pencil-ruler__pencil">
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        <path d="m15 5 4 4" />
      </g>
    </svg>
  )
}

export default PencilRulerIcon
