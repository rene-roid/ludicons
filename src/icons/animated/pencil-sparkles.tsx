import type { SVGProps } from 'react'

export interface PencilSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn to life: the sparkles go out and the pencil draws a big star in one line; it lights up solid, swells and bursts,
// and the pieces fly off to be the sparkles again as the pencil swings back.
const css = `
.la-pencil-sparkles .la-pencil-sparkles__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-sparkles .la-pencil-sparkles__s1 { transform-box: view-box; transform-origin: 4px 7px; }
.la-pencil-sparkles .la-pencil-sparkles__s2 { transform-box: view-box; transform-origin: 9px 3px; }
.la-pencil-sparkles .la-pencil-sparkles__s3 { transform-box: view-box; transform-origin: 20px 17px; }
.la-pencil-sparkles .la-pencil-sparkles__fx-star { opacity: 0; transform-box: view-box; transform-origin: 8.6px 14.6px; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s1, .la-pencil-sparkles.la-on .la-pencil-sparkles__s1 { animation: la-pencil-sparkles-s1 1.2s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s2, .la-pencil-sparkles.la-on .la-pencil-sparkles__s2 { animation: la-pencil-sparkles-s2 1.2s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s3, .la-pencil-sparkles.la-on .la-pencil-sparkles__s3 { animation: la-pencil-sparkles-s3 1.2s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__fx-star, .la-pencil-sparkles.la-on .la-pencil-sparkles__fx-star { animation: la-pencil-sparkles-star 1.2s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__pencil, .la-pencil-sparkles.la-on .la-pencil-sparkles__pencil { animation: la-pencil-sparkles-pencil 1.2s both; }
@keyframes la-pencil-sparkles-s1 {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.5% { transform: scale(.45); opacity: 1; animation-timing-function: steps(1, end); }
  7.9% { transform: scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  65.8% { transform: translate(2.5px, 3px) scale(.3); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.7% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-pencil-sparkles-s2 {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.5% { transform: scale(.45); opacity: 1; animation-timing-function: steps(1, end); }
  7.9% { transform: scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  67.5% { transform: translate(0px, 5px) scale(.3); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.3% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-pencil-sparkles-s3 {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  7.5% { transform: scale(.45); opacity: 1; animation-timing-function: steps(1, end); }
  7.9% { transform: scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  81.7% { transform: translate(-7px, -1.5px) scale(.3); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-pencil-sparkles-star {
  0% { opacity: 0; fill: transparent; transform: none; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: .02 3; animation-timing-function: linear; }
  46.7% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  50% { opacity: 1; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { opacity: 1; fill: currentColor; transform: scale(1.12); stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.5% { opacity: 1; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.7% { opacity: 1; fill: currentColor; transform: scale(.45); stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  67.1% { opacity: 0; fill: currentColor; transform: scale(.45); stroke-dasharray: 1.05 3; }
  100% { opacity: 0; fill: currentColor; transform: scale(.45); stroke-dasharray: 1.05 3; }
}
@keyframes la-pencil-sparkles-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  2.5% { transform: translate(0.62px, -1.39px) rotate(1.9deg) scale(0.948); stroke-width: 2.11px; animation-timing-function: linear; }
  5% { transform: translate(2.11px, -4.72px) rotate(6.6deg) scale(0.825); stroke-width: 2.42px; animation-timing-function: linear; }
  7.5% { transform: translate(3.89px, -8.68px) rotate(12.1deg) scale(0.678); stroke-width: 2.95px; animation-timing-function: linear; }
  10% { transform: translate(5.38px, -12.01px) rotate(16.7deg) scale(0.555); stroke-width: 3.6px; animation-timing-function: linear; }
  12.5% { transform: translate(6px, -13.4px) rotate(18.7deg) scale(0.504); stroke-width: 3.97px; animation-timing-function: linear; }
  14.6% { transform: translate(6.71px, -10.81px) rotate(10.3deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  16.8% { transform: translate(8.05px, -8.85px) rotate(0deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  18.9% { transform: translate(10.48px, -7.32px) rotate(-9.7deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  21% { transform: translate(12.6px, -6.8px) rotate(-10.7deg) scale(0.465); stroke-width: 4.3px; animation-timing-function: linear; }
  23.2% { transform: translate(10.01px, -6.09px) rotate(-9.7deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  25.3% { transform: translate(8.05px, -4.75px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  27.4% { transform: translate(6.52px, -2.32px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  29.6% { transform: translate(6px, -0.2px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  31.7% { transform: translate(5.29px, -2.79px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  33.9% { transform: translate(3.95px, -4.75px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  36% { transform: translate(1.52px, -6.28px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  38.1% { transform: translate(-0.6px, -6.8px) rotate(-5deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  40.3% { transform: translate(1.99px, -7.51px) rotate(-4deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  42.4% { transform: translate(3.95px, -8.85px) rotate(1.7deg) scale(0.56); stroke-width: 3.57px; animation-timing-function: linear; }
  44.5% { transform: translate(5.48px, -11.28px) rotate(11deg) scale(0.551); stroke-width: 3.63px; animation-timing-function: linear; }
  46.7% { transform: translate(6px, -13.4px) rotate(19.3deg) scale(0.513); stroke-width: 3.9px; animation-timing-function: linear; }
  49.4% { transform: translate(8.59px, -9.95px) rotate(4.7deg) scale(0.536); stroke-width: 3.73px; animation-timing-function: linear; }
  52.2% { transform: translate(13.41px, -3.55px) rotate(-22.4deg) scale(0.562); stroke-width: 3.56px; animation-timing-function: linear; }
  55% { transform: translate(16px, -0.1px) rotate(-37deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: steps(1, end); }
  69.2% { transform: translate(16px, -0.1px) rotate(-37deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  72.2% { transform: translate(15.31px, -0.1px) rotate(-35.4deg) scale(0.617); stroke-width: 3.24px; animation-timing-function: linear; }
  75.2% { transform: translate(13.5px, -0.08px) rotate(-31.2deg) scale(0.662); stroke-width: 3.02px; animation-timing-function: linear; }
  78.2% { transform: translate(10.94px, -0.07px) rotate(-25.3deg) scale(0.727); stroke-width: 2.75px; animation-timing-function: linear; }
  81.3% { transform: translate(8px, -0.05px) rotate(-18.5deg) scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  84.3% { transform: translate(5.06px, -0.03px) rotate(-11.7deg) scale(0.873); stroke-width: 2.29px; animation-timing-function: linear; }
  87.3% { transform: translate(2.5px, -0.02px) rotate(-5.8deg) scale(0.938); stroke-width: 2.13px; animation-timing-function: linear; }
  90.3% { transform: translate(0.69px, 0px) rotate(-1.6deg) scale(0.983); stroke-width: 2.03px; animation-timing-function: linear; }
  93.3% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-sparkles .la-pencil-sparkles__s1, .la-pencil-sparkles .la-pencil-sparkles__s2, .la-pencil-sparkles .la-pencil-sparkles__s3, .la-pencil-sparkles .la-pencil-sparkles__fx-star, .la-pencil-sparkles .la-pencil-sparkles__pencil { animation: none !important; } }
`

export function PencilSparklesIcon({ size = 24, animate, className, ...props }: PencilSparklesIconProps) {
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
      className={`la-pencil-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pencil-sparkles__fx-star" pathLength={1} d="M8.6 8Q9.39 13.81 15.2 14.6Q9.39 15.39 8.6 21.2Q7.81 15.39 2 14.6Q7.81 13.81 8.6 8" />
      <g className="la-pencil-sparkles__s1">
        <path d="M4 5v4" />
        <path d="M6 7H2" />
      </g>
      <g className="la-pencil-sparkles__s2">
        <path d="M10 3H8" />
        <path d="M9 2v2" />
      </g>
      <g className="la-pencil-sparkles__s3">
        <path d="M20 15v4" />
        <path d="M22 17h-4" />
      </g>
      <g className="la-pencil-sparkles__pencil">
        <path d="m15.007 5.008 3.987 3.986" />
        <path d="M21.174 6.813a2.82 2.82 0 0 0-3.986-3.987L3.842 16.175a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </g>
    </svg>
  )
}

export default PencilSparklesIcon
