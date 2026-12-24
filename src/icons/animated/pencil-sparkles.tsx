import type { SVGProps } from 'react'

export interface PencilSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written for you: the sparkles go out as the pencil is picked up, it writes a line of handwriting as pencil does, and they open again
// one by one behind it, the last as it comes home.
const css = `
.la-pencil-sparkles .la-pencil-sparkles__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-sparkles .la-pencil-sparkles__fx-ink { opacity: 0; }
.la-pencil-sparkles .la-pencil-sparkles__s1 { transform-box: view-box; transform-origin: 4px 7px; }
.la-pencil-sparkles .la-pencil-sparkles__s2 { transform-box: view-box; transform-origin: 9px 3px; }
.la-pencil-sparkles .la-pencil-sparkles__s3 { transform-box: view-box; transform-origin: 20px 17px; }
.la-pencil-sparkles:hover .la-pencil-sparkles__pencil, .la-pencil-sparkles.la-on .la-pencil-sparkles__pencil { animation: la-pencil-sparkles-pencil 1s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__fx-ink, .la-pencil-sparkles.la-on .la-pencil-sparkles__fx-ink { animation: la-pencil-sparkles-fx-ink 1s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s1, .la-pencil-sparkles.la-on .la-pencil-sparkles__s1 { animation: la-pencil-sparkles-s1 1s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s2, .la-pencil-sparkles.la-on .la-pencil-sparkles__s2 { animation: la-pencil-sparkles-s2 1s both; }
.la-pencil-sparkles:hover .la-pencil-sparkles__s3, .la-pencil-sparkles.la-on .la-pencil-sparkles__s3 { animation: la-pencil-sparkles-s3 1s both; }
@keyframes la-pencil-sparkles-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17% { transform: translate(1.4px, -1.4px) rotate(-14deg) scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  19.87% { transform: translate(2.25px, -2.31px) rotate(-15.51deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  22.73% { transform: translate(2.82px, -3.48px) rotate(-16.53deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  25.6% { transform: translate(3.54px, -4.55px) rotate(-17.8deg) scale(0.65); stroke-width: 3.08px; animation-timing-function: linear; }
  28.47% { transform: translate(4.56px, -4.11px) rotate(-19.6deg) scale(0.65); stroke-width: 3.05px; animation-timing-function: linear; }
  31.33% { transform: translate(5.19px, -2.97px) rotate(-20.72deg) scale(0.69); stroke-width: 2.88px; animation-timing-function: linear; }
  34.2% { transform: translate(5.88px, -1.88px) rotate(-21.95deg) scale(0.73); stroke-width: 2.72px; animation-timing-function: linear; }
  37.07% { transform: translate(6.95px, -2.04px) rotate(-23.84deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  39.93% { transform: translate(7.63px, -3.15px) rotate(-25.05deg) scale(0.67); stroke-width: 2.99px; animation-timing-function: linear; }
  42.8% { transform: translate(8.36px, -4.22px) rotate(-26.34deg) scale(0.62); stroke-width: 3.23px; animation-timing-function: linear; }
  45.67% { transform: translate(9.44px, -4.05px) rotate(-28.27deg) scale(0.62); stroke-width: 3.23px; animation-timing-function: linear; }
  48.53% { transform: translate(10.16px, -2.97px) rotate(-29.54deg) scale(0.66); stroke-width: 3.03px; animation-timing-function: linear; }
  51.4% { transform: translate(10.98px, -1.97px) rotate(-30.99deg) scale(0.69); stroke-width: 2.88px; animation-timing-function: linear; }
  54.27% { transform: translate(12.06px, -2.39px) rotate(-32.91deg) scale(0.67); stroke-width: 2.99px; animation-timing-function: linear; }
  57.13% { transform: translate(12.81px, -3.45px) rotate(-34.24deg) scale(0.63); stroke-width: 3.17px; animation-timing-function: linear; }
  60%, 64% { transform: translate(13.8px, -4.21px) rotate(-36deg) scale(0.59); stroke-width: 3.36px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-sparkles-fx-ink {
  0% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60%, 66% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  86% { opacity: 1; stroke-dasharray: .15 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: .15 3; stroke-dashoffset: -.9; }
}
@keyframes la-pencil-sparkles-s1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: rotate(-60deg) scale(0); animation-timing-function: steps(1, end); }
  40% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-pencil-sparkles-s2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: rotate(-60deg) scale(0); animation-timing-function: steps(1, end); }
  52% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-pencil-sparkles-s3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: rotate(-60deg) scale(0); animation-timing-function: steps(1, end); }
  72% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-sparkles .la-pencil-sparkles__pencil, .la-pencil-sparkles .la-pencil-sparkles__fx-ink, .la-pencil-sparkles .la-pencil-sparkles__s1, .la-pencil-sparkles .la-pencil-sparkles__s2, .la-pencil-sparkles .la-pencil-sparkles__s3 { animation: none !important; } }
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
      <path className="la-pencil-sparkles__fx-ink" pathLength={1} d="M4 20.6C4.99 20.6 5.49 17.32 6.48 17.32C7.47 17.32 7.97 20.36 8.96 20.36C9.95 20.36 10.45 17.56 11.44 17.56C12.43 17.56 12.93 20.12 13.92 20.12C14.91 20.12 15.41 17.79 16.4 17.79" strokeWidth={2.4} />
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
