import type { SVGProps } from 'react'

export interface ForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fwd: the arrowhead backs up along its own pipe, round the bend (as the corner arrows do), and a letter lands in
// front of it; then the arrow shoots round the corner, hits the letter square in the back and sends it flying on to
// the next person, and eases home.
const css = `
.la-forward { overflow: visible; }
.la-forward .la-forward__fx-head { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-forward .la-forward__fx-line { opacity: 0; }
.la-forward .la-forward__fx-mail { opacity: 0; transform-box: view-box; transform-origin: 15.8px 12px; }
.la-forward:hover .la-forward__arrow, .la-forward.la-on .la-forward__arrow { animation: la-forward-swap 1.15s steps(1, end) both; }
.la-forward:hover .la-forward__fx-line, .la-forward.la-on .la-forward__fx-line { animation: la-forward-trail 1.15s both; }
.la-forward:hover .la-forward__fx-head, .la-forward.la-on .la-forward__fx-head { animation: la-forward-ride 1.15s both; }
.la-forward:hover .la-forward__fx-head-tip, .la-forward.la-on .la-forward__fx-head-tip { animation: la-forward-arms 1.15s both; }
.la-forward:hover .la-forward__fx-mail, .la-forward.la-on .la-forward__fx-mail { animation: la-forward-mail 1.15s both; }
@keyframes la-forward-swap {
  0% { opacity: 1; }
  0.87% { opacity: 0; }
  93.13% { opacity: 1; }
}
@keyframes la-forward-ride {
  0% { opacity: 0; transform: translate(20px, 12px) rotate(0deg); animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; transform: translate(19.98px, 12px) rotate(0deg); animation-timing-function: linear; }
  3.13% { opacity: 1; transform: translate(19.67px, 12px) rotate(0deg); animation-timing-function: linear; }
  5.39% { opacity: 1; transform: translate(18.87px, 12px) rotate(0deg); animation-timing-function: linear; }
  7.65% { opacity: 1; transform: translate(17.32px, 12px) rotate(0deg); animation-timing-function: linear; }
  9.91% { opacity: 1; transform: translate(14.72px, 12px) rotate(0deg); animation-timing-function: linear; }
  12.17% { opacity: 1; transform: translate(11.29px, 12px) rotate(0deg); animation-timing-function: linear; }
  14.43% { opacity: 1; transform: translate(8.21px, 12px) rotate(0deg); animation-timing-function: linear; }
  16.7% { opacity: 1; transform: translate(6.09px, 12.48px) rotate(-28.48deg); animation-timing-function: linear; }
  18.96% { opacity: 1; transform: translate(4.96px, 13.4px) rotate(-49.48deg); animation-timing-function: linear; }
  21.22% { opacity: 1; transform: translate(4.43px, 14.2px) rotate(-63.2deg); animation-timing-function: linear; }
  23.48% { opacity: 1; transform: translate(4.2px, 14.75px) rotate(-71.76deg); animation-timing-function: linear; }
  25.74% { opacity: 1; transform: translate(4.11px, 15.07px) rotate(-76.54deg); animation-timing-function: linear; }
  28% { opacity: 1; transform: translate(4.08px, 15.2px) rotate(-78.44deg); animation-timing-function: linear; }
  28.7% { opacity: 1; transform: translate(4.08px, 15.21px) rotate(-78.54deg); animation-timing-function: linear; }
  38.26% { opacity: 1; transform: translate(4.02px, 15.6px) rotate(-84.27deg); animation-timing-function: linear; }
  39.39% { opacity: 1; transform: translate(4.03px, 15.53px) rotate(-83.27deg); animation-timing-function: linear; }
  40.52% { opacity: 1; transform: translate(4.06px, 15.3px) rotate(-79.97deg); animation-timing-function: linear; }
  41.65% { opacity: 1; transform: translate(4.16px, 14.89px) rotate(-73.83deg); animation-timing-function: linear; }
  42.78% { opacity: 1; transform: translate(4.4px, 14.25px) rotate(-64.1deg); animation-timing-function: linear; }
  43.91% { opacity: 1; transform: translate(4.94px, 13.42px) rotate(-49.87deg); animation-timing-function: linear; }
  45.04% { opacity: 1; transform: translate(5.99px, 12.54px) rotate(-30.13deg); animation-timing-function: linear; }
  46.17% { opacity: 1; transform: translate(7.7px, 12.01px) rotate(-4.26deg); animation-timing-function: linear; }
  47.3% { opacity: 1; transform: translate(9.88px, 12px) rotate(0deg); animation-timing-function: linear; }
  48.43% { opacity: 1; transform: translate(12.2px, 12px) rotate(0deg); animation-timing-function: linear; }
  49.57% { opacity: 1; transform: translate(14.36px, 12px) rotate(0deg); animation-timing-function: linear; }
  50.7% { opacity: 1; transform: translate(16.2px, 12px) rotate(0deg); animation-timing-function: linear; }
  51.83% { opacity: 1; transform: translate(17.69px, 12px) rotate(0deg); animation-timing-function: linear; }
  52.96% { opacity: 1; transform: translate(18.85px, 12px) rotate(0deg); animation-timing-function: linear; }
  54.09% { opacity: 1; transform: translate(19.75px, 12px) rotate(0deg); animation-timing-function: linear; }
  55.22% { opacity: 1; transform: translate(20.43px, 12px) rotate(0deg); animation-timing-function: linear; }
  56.35% { opacity: 1; transform: translate(20.94px, 12px) rotate(0deg); animation-timing-function: linear; }
  57.48% { opacity: 1; transform: translate(21.3px, 12px) rotate(0deg); animation-timing-function: linear; }
  58.61% { opacity: 1; transform: translate(21.53px, 12px) rotate(0deg); animation-timing-function: linear; }
  59.74% { opacity: 1; transform: translate(21.66px, 12px) rotate(0deg); animation-timing-function: linear; }
  60.87% { opacity: 1; transform: translate(21.7px, 12px) rotate(0deg); animation-timing-function: linear; }
  66.96% { opacity: 1; transform: translate(21.7px, 12px) rotate(0deg); animation-timing-function: linear; }
  70.43% { opacity: 1; transform: translate(21.55px, 12px) rotate(0deg); animation-timing-function: linear; }
  73.91% { opacity: 1; transform: translate(21.04px, 12px) rotate(0deg); animation-timing-function: linear; }
  77.39% { opacity: 1; transform: translate(20.57px, 12px) rotate(0deg); animation-timing-function: linear; }
  80.87% { opacity: 1; transform: translate(20.29px, 12px) rotate(0deg); animation-timing-function: linear; }
  84.35% { opacity: 1; transform: translate(20.13px, 12px) rotate(0deg); animation-timing-function: linear; }
  87.83% { opacity: 1; transform: translate(20.04px, 12px) rotate(0deg); animation-timing-function: linear; }
  91.3% { opacity: 1; transform: translate(20px, 12px) rotate(0deg); animation-timing-function: linear; }
  93.04% { opacity: 1; transform: translate(20px, 12px) rotate(0deg); animation-timing-function: steps(1, end); }
  93.13%, 100% { opacity: 0; transform: translate(20px, 12px) rotate(0deg); }
}
@keyframes la-forward-trail {
  0% { opacity: 0; stroke-dasharray: 20.28 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; stroke-dasharray: 20.26 60; stroke-dashoffset: -3; animation-timing-function: linear; }
  3.13% { opacity: 1; stroke-dasharray: 20.01 60; stroke-dashoffset: -2.94; animation-timing-function: linear; }
  5.39% { opacity: 1; stroke-dasharray: 19.35 60; stroke-dashoffset: -2.81; animation-timing-function: linear; }
  7.65% { opacity: 1; stroke-dasharray: 18.07 60; stroke-dashoffset: -2.54; animation-timing-function: linear; }
  9.91% { opacity: 1; stroke-dasharray: 15.91 60; stroke-dashoffset: -2.09; animation-timing-function: linear; }
  12.17% { opacity: 1; stroke-dasharray: 13.07 60; stroke-dashoffset: -1.51; animation-timing-function: linear; }
  14.43% { opacity: 1; stroke-dasharray: 10.51 60; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  16.7% { opacity: 1; stroke-dasharray: 8.7 60; stroke-dashoffset: -0.6; animation-timing-function: linear; }
  18.96% { opacity: 1; stroke-dasharray: 7.48 60; stroke-dashoffset: -0.35; animation-timing-function: linear; }
  21.22% { opacity: 1; stroke-dasharray: 6.69 60; stroke-dashoffset: -0.18; animation-timing-function: linear; }
  23.48% { opacity: 1; stroke-dasharray: 6.19 60; stroke-dashoffset: -0.08; animation-timing-function: linear; }
  25.74% { opacity: 1; stroke-dasharray: 5.92 60; stroke-dashoffset: -0.02; animation-timing-function: linear; }
  28% { opacity: 1; stroke-dasharray: 5.81 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.7% { opacity: 1; stroke-dasharray: 5.8 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.26% { opacity: 1; stroke-dasharray: 5.4 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  39.39% { opacity: 1; stroke-dasharray: 5.45 60; stroke-dashoffset: -0.02; animation-timing-function: linear; }
  40.52% { opacity: 1; stroke-dasharray: 5.63 60; stroke-dashoffset: -0.07; animation-timing-function: linear; }
  41.65% { opacity: 1; stroke-dasharray: 5.96 60; stroke-dashoffset: -0.17; animation-timing-function: linear; }
  42.78% { opacity: 1; stroke-dasharray: 6.48 60; stroke-dashoffset: -0.33; animation-timing-function: linear; }
  43.91% { opacity: 1; stroke-dasharray: 7.24 60; stroke-dashoffset: -0.56; animation-timing-function: linear; }
  45.04% { opacity: 1; stroke-dasharray: 8.29 60; stroke-dashoffset: -0.89; animation-timing-function: linear; }
  46.17% { opacity: 1; stroke-dasharray: 9.67 60; stroke-dashoffset: -1.31; animation-timing-function: linear; }
  47.3% { opacity: 1; stroke-dasharray: 11.34 60; stroke-dashoffset: -1.82; animation-timing-function: linear; }
  48.43% { opacity: 1; stroke-dasharray: 13.11 60; stroke-dashoffset: -2.37; animation-timing-function: linear; }
  49.57% { opacity: 1; stroke-dasharray: 14.77 60; stroke-dashoffset: -2.88; animation-timing-function: linear; }
  50.7% { opacity: 1; stroke-dasharray: 16.18 60; stroke-dashoffset: -3.31; animation-timing-function: linear; }
  51.83% { opacity: 1; stroke-dasharray: 17.31 60; stroke-dashoffset: -3.66; animation-timing-function: linear; }
  52.96% { opacity: 1; stroke-dasharray: 18.21 60; stroke-dashoffset: -3.93; animation-timing-function: linear; }
  54.09% { opacity: 1; stroke-dasharray: 18.89 60; stroke-dashoffset: -4.14; animation-timing-function: linear; }
  55.22% { opacity: 1; stroke-dasharray: 19.41 60; stroke-dashoffset: -4.3; animation-timing-function: linear; }
  56.35% { opacity: 1; stroke-dasharray: 19.8 60; stroke-dashoffset: -4.42; animation-timing-function: linear; }
  57.48% { opacity: 1; stroke-dasharray: 20.07 60; stroke-dashoffset: -4.5; animation-timing-function: linear; }
  58.61% { opacity: 1; stroke-dasharray: 20.25 60; stroke-dashoffset: -4.56; animation-timing-function: linear; }
  59.74% { opacity: 1; stroke-dasharray: 20.35 60; stroke-dashoffset: -4.59; animation-timing-function: linear; }
  60.87% { opacity: 1; stroke-dasharray: 20.38 60; stroke-dashoffset: -4.6; animation-timing-function: linear; }
  66.96% { opacity: 1; stroke-dasharray: 20.38 60; stroke-dashoffset: -4.6; animation-timing-function: linear; }
  70.43% { opacity: 1; stroke-dasharray: 20.37 60; stroke-dashoffset: -4.46; animation-timing-function: linear; }
  73.91% { opacity: 1; stroke-dasharray: 20.34 60; stroke-dashoffset: -3.97; animation-timing-function: linear; }
  77.39% { opacity: 1; stroke-dasharray: 20.32 60; stroke-dashoffset: -3.53; animation-timing-function: linear; }
  80.87% { opacity: 1; stroke-dasharray: 20.3 60; stroke-dashoffset: -3.27; animation-timing-function: linear; }
  84.35% { opacity: 1; stroke-dasharray: 20.29 60; stroke-dashoffset: -3.12; animation-timing-function: linear; }
  87.83% { opacity: 1; stroke-dasharray: 20.29 60; stroke-dashoffset: -3.04; animation-timing-function: linear; }
  91.3% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: -3; animation-timing-function: linear; }
  93.04% { opacity: 1; stroke-dasharray: 20.28 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  93.13%, 100% { opacity: 0; stroke-dasharray: 20.28 60; stroke-dashoffset: -3; }
}
@keyframes la-forward-arms {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  0.87% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  3.13% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.39% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.65% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.91% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  12.17% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  14.43% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.7% { stroke-dasharray: 0.93 2; stroke-dashoffset: -0.06; animation-timing-function: linear; }
  18.96% { stroke-dasharray: 0.77 2; stroke-dashoffset: -0.13; animation-timing-function: linear; }
  21.22% { stroke-dasharray: 0.68 2; stroke-dashoffset: -0.18; animation-timing-function: linear; }
  23.48% { stroke-dasharray: 0.64 2; stroke-dashoffset: -0.19; animation-timing-function: linear; }
  25.74% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  28% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  28.7% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  38.26% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  39.39% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  40.52% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  41.65% { stroke-dasharray: 0.64 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  42.78% { stroke-dasharray: 0.67 2; stroke-dashoffset: -0.18; animation-timing-function: linear; }
  43.91% { stroke-dasharray: 0.76 2; stroke-dashoffset: -0.14; animation-timing-function: linear; }
  45.04% { stroke-dasharray: 0.92 2; stroke-dashoffset: -0.06; animation-timing-function: linear; }
  46.17% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.3% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.43% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.57% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.7% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  51.83% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  54.09% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  55.22% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.35% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  57.48% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  58.61% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  59.74% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.87% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.43% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  73.91% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  77.39% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80.87% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  84.35% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  87.83% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  91.3% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  93.04% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-forward-mail {
  0% { opacity: 0; transform: translateY(-5px) scale(.7); animation-timing-function: steps(1, end); }
  16.52% { opacity: 1; transform: translateY(-5px) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  26.96% { opacity: 1; transform: none; animation-timing-function: linear; }
  46.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  66.52% { opacity: 1; transform: translate(17px, -5px) rotate(12deg) scale(.55); animation-timing-function: linear; }
  75.22% { opacity: 1; transform: translate(21px, -7px) rotate(16deg) scale(.2); animation-timing-function: steps(1, end); }
  75.3%, 100% { opacity: 0; transform: translate(21px, -7px) rotate(16deg) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-forward .la-forward__arrow, .la-forward .la-forward__fx-line, .la-forward .la-forward__fx-head, .la-forward .la-forward__fx-head-tip, .la-forward .la-forward__fx-mail { animation: none !important; } }
`

export function ForwardIcon({ size = 24, animate, className, ...props }: ForwardIconProps) {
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
      className={`la-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-forward__arrow">
        <path d="m15 17 5-5-5-5" />
        <path d="M4 18v-2a4 4 0 0 1 4-4h12" />
      </g>
      <path className="la-forward__fx-line" d="M4 21v-5a4 4 0 0 1 4-4h15" />
      <g className="la-forward__fx-head">
        <path className="la-forward__fx-head-tip" pathLength={1} d="M-5-5 0 0-5 5" />
      </g>
      <g className="la-forward__fx-mail">
        <rect className="la-forward__fx-mail-paper" x="10.5" y="8" width="10.6" height="8" rx="1.5" />
        <path className="la-forward__fx-mail-flap" d="m11 9.2 4.8 3.6 4.8-3.6" />
      </g>
    </svg>
  )
}

export default ForwardIcon
