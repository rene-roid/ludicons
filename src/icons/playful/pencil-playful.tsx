import type { SVGProps } from 'react'

export interface PencilPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dot, dot, smile: the pencil is picked up, dabs in two eyes, sweeps a big smile under them and stands back to look;
// the face winks, rubs itself out, and the pencil swings back to its place.
const css = `
.la-pencil-playful .la-pencil-playful__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-playful .la-pencil-playful__fx-eye-1, .la-pencil-playful .la-pencil-playful__fx-eye-2, .la-pencil-playful .la-pencil-playful__fx-smile { opacity: 0; }
.la-pencil-playful .la-pencil-playful__wink { transform-box: view-box; transform-origin: 10.6px 13.9px; }
.la-pencil-playful:hover .la-pencil-playful__fx-eye-1, .la-pencil-playful.la-on .la-pencil-playful__fx-eye-1 { animation: la-pencil-playful-eye-1 1.2s both; }
.la-pencil-playful:hover .la-pencil-playful__fx-eye-2, .la-pencil-playful.la-on .la-pencil-playful__fx-eye-2 { animation: la-pencil-playful-eye-2 1.2s both; }
.la-pencil-playful:hover .la-pencil-playful__fx-smile, .la-pencil-playful.la-on .la-pencil-playful__fx-smile { animation: la-pencil-playful-smile 1.2s both; }
.la-pencil-playful:hover .la-pencil-playful__wink, .la-pencil-playful.la-on .la-pencil-playful__wink { animation: la-pencil-playful-wink 1.2s both; }
.la-pencil-playful:hover .la-pencil-playful__pencil, .la-pencil-playful.la-on .la-pencil-playful__pencil { animation: la-pencil-playful-pencil 1.2s both; }
@keyframes la-pencil-playful-eye-1 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.7% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.7% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.3% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-playful-eye-2 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.3% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-playful-smile {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.8% { opacity: 1; stroke-dasharray: 0.045 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.1% { opacity: 1; stroke-dasharray: 0.164 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  39.4% { opacity: 1; stroke-dasharray: 0.332 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.7% { opacity: 1; stroke-dasharray: 0.525 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  44% { opacity: 1; stroke-dasharray: 0.718 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.3% { opacity: 1; stroke-dasharray: 0.886 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.5% { opacity: 1; stroke-dasharray: 1.005 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.8% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  71.7% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  80.4% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
}
@keyframes la-pencil-playful-wink {
  0% { transform: none; }
  62.5% { transform: none; animation-timing-function: steps(1, end); }
  62.9% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  73.3% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pencil-playful-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  2.3% { transform: translate(0.21px, -0.92px) rotate(0.3deg) scale(0.958); stroke-width: 2.09px; animation-timing-function: linear; }
  4.7% { transform: translate(0.7px, -3.1px) rotate(1.1deg) scale(0.859); stroke-width: 2.33px; animation-timing-function: linear; }
  7% { transform: translate(1.3px, -5.7px) rotate(1.9deg) scale(0.741); stroke-width: 2.7px; animation-timing-function: linear; }
  9.3% { transform: translate(1.79px, -7.88px) rotate(2.7deg) scale(0.642); stroke-width: 3.12px; animation-timing-function: linear; }
  11.7% { transform: translate(2px, -8.8px) rotate(3deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.7% { transform: translate(2px, -6.2px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  18.6% { transform: translate(4px, -8.13px) rotate(-2.7deg) scale(0.591); stroke-width: 3.38px; animation-timing-function: linear; }
  20.6% { transform: translate(6px, -9px) rotate(-0.3deg) scale(0.567); stroke-width: 3.53px; animation-timing-function: linear; }
  22.5% { transform: translate(8px, -8.8px) rotate(2deg) scale(0.598); stroke-width: 3.34px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: translate(8px, -6.2px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  29.2% { transform: translate(5.47px, -6.52px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  30.8% { transform: translate(2.93px, -5.96px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  32.5% { transform: translate(0.4px, -4.5px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  34.8% { transform: translate(0.54px, -3.85px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  37.1% { transform: translate(1.22px, -2.4px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  39.4% { transform: translate(2.77px, -1.06px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  41.7% { transform: translate(5px, -0.52px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  44% { transform: translate(7.23px, -1.06px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  46.3% { transform: translate(8.78px, -2.4px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  48.5% { transform: translate(9.46px, -3.85px) rotate(-6deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  50.8% { transform: translate(9.6px, -4.5px) rotate(-7deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  53.9% { transform: translate(10.74px, -3.44px) rotate(-13.7deg) scale(0.616); stroke-width: 3.25px; animation-timing-function: linear; }
  56.9% { transform: translate(12.86px, -1.46px) rotate(-26.3deg) scale(0.644); stroke-width: 3.1px; animation-timing-function: linear; }
  60% { transform: translate(14px, -0.4px) rotate(-33deg) scale(0.66); stroke-width: 3.03px; animation-timing-function: steps(1, end); }
  70.8% { transform: translate(14px, -0.4px) rotate(-33deg) scale(0.66); stroke-width: 3.03px; animation-timing-function: linear; }
  73.8% { transform: translate(13.4px, -0.38px) rotate(-31.6deg) scale(0.675); stroke-width: 2.96px; animation-timing-function: linear; }
  76.7% { transform: translate(11.81px, -0.34px) rotate(-27.8deg) scale(0.713); stroke-width: 2.8px; animation-timing-function: linear; }
  79.6% { transform: translate(9.57px, -0.27px) rotate(-22.6deg) scale(0.768); stroke-width: 2.61px; animation-timing-function: linear; }
  82.5% { transform: translate(7px, -0.2px) rotate(-16.5deg) scale(0.83); stroke-width: 2.41px; animation-timing-function: linear; }
  85.4% { transform: translate(4.43px, -0.13px) rotate(-10.4deg) scale(0.892); stroke-width: 2.24px; animation-timing-function: linear; }
  88.3% { transform: translate(2.19px, -0.06px) rotate(-5.2deg) scale(0.947); stroke-width: 2.11px; animation-timing-function: linear; }
  91.3% { transform: translate(0.6px, -0.02px) rotate(-1.4deg) scale(0.985); stroke-width: 2.03px; animation-timing-function: linear; }
  94.2% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-playful .la-pencil-playful__fx-eye-1, .la-pencil-playful .la-pencil-playful__fx-eye-2, .la-pencil-playful .la-pencil-playful__fx-smile, .la-pencil-playful .la-pencil-playful__wink, .la-pencil-playful .la-pencil-playful__pencil { animation: none !important; } }
`

export function PencilPlayfulIcon({ size = 24, animate, className, ...props }: PencilPlayfulIconProps) {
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
      className={`la-pencil-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pencil-playful__fx-eye-1" pathLength={1} d="M4.6 12.6v2.6" />
      <g className="la-pencil-playful__wink">
        <path className="la-pencil-playful__fx-eye-2" pathLength={1} d="M10.6 12.6v2.6" />
      </g>
      <path className="la-pencil-playful__fx-smile" pathLength={1} d="M3 16.9C3.8 22.2 11.4 22.2 12.2 16.9" />
      <g className="la-pencil-playful__pencil">
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        <path d="m15 5 4 4" />
      </g>
    </svg>
  )
}

export default PencilPlayfulIcon
