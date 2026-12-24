import { type SVGProps, useId } from 'react'

export interface DicesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pair of dice: both are thrown at once and tumble over and over, the back one a beat behind, their faces going
// by; each hangs on its last corner and drops, and the lucky pair lights up solid with white pips before the ink
// fades out of it again.
const css = `
.la-dices .la-dices__front { transform-box: view-box; transform-origin: 8px 16px; }
.la-dices .la-dices__back { transform-box: view-box; transform-origin: 14.94px 9.03px; }
.la-dices .la-dices__fx-front-1 { opacity: 0; }
.la-dices .la-dices__fx-back-1 { opacity: 0; }
.la-dices .la-dices__fx-front-2 { opacity: 0; }
.la-dices .la-dices__fx-back-2 { opacity: 0; }
.la-dices .la-dices__fx-front-3 { opacity: 0; }
.la-dices .la-dices__fx-back-3 { opacity: 0; }
.la-dices .la-dices__fx-back { opacity: 0; }
.la-dices .la-dices__fx-ink { opacity: 0; }
.la-dices .la-dices__fx-ink { opacity: 0; }
.la-dices:hover .la-dices__front, .la-dices.la-on .la-dices__front { animation: la-dices-tumble-front 1.25s both; }
.la-dices:hover .la-dices__back, .la-dices.la-on .la-dices__back { animation: la-dices-tumble-back 1.25s both; }
.la-dices:hover .la-dices__fx-front-1, .la-dices.la-on .la-dices__fx-front-1 { animation: la-dices-front-1-show 1.25s both; }
.la-dices:hover .la-dices__fx-back-1, .la-dices.la-on .la-dices__fx-back-1 { animation: la-dices-back-1-show 1.25s both; }
.la-dices:hover .la-dices__fx-front-2, .la-dices.la-on .la-dices__fx-front-2 { animation: la-dices-front-2-show 1.25s both; }
.la-dices:hover .la-dices__fx-back-2, .la-dices.la-on .la-dices__fx-back-2 { animation: la-dices-back-2-show 1.25s both; }
.la-dices:hover .la-dices__fx-front-3, .la-dices.la-on .la-dices__fx-front-3 { animation: la-dices-front-3-show 1.25s both; }
.la-dices:hover .la-dices__fx-back-3, .la-dices.la-on .la-dices__fx-back-3 { animation: la-dices-back-3-show 1.25s both; }
.la-dices:hover .la-dices__own-front, .la-dices.la-on .la-dices__own-front { animation: la-dices-own-front-hide 1.25s both; }
.la-dices:hover .la-dices__own-back, .la-dices.la-on .la-dices__own-back { animation: la-dices-own-back-hide 1.25s both; }
.la-dices:hover .la-dices__real-back, .la-dices.la-on .la-dices__real-back { animation: la-dices-swap 1.25s both; }
.la-dices:hover .la-dices__fx-back, .la-dices.la-on .la-dices__fx-back { animation: la-dices-back-show 1.25s both; }
.la-dices:hover .la-dices__fx-ink, .la-dices.la-on .la-dices__fx-ink { animation: la-dices-glow 1.25s both; }
@keyframes la-dices-tumble-front {
  0% { transform: none; animation-timing-function: linear; }
  1.72% { transform: translate(0.22px, -0.22px) rotate(1.25deg); animation-timing-function: linear; }
  3.45% { transform: translate(0.43px, -0.43px) rotate(4.52deg); animation-timing-function: linear; }
  5.17% { transform: translate(0.65px, -0.65px) rotate(9.34deg); animation-timing-function: linear; }
  6.89% { transform: translate(0.86px, -0.86px) rotate(22.78deg); animation-timing-function: linear; }
  8.62% { transform: translate(0.9px, -0.9px) rotate(44.25deg); animation-timing-function: linear; }
  10.34% { transform: translate(0.9px, -0.9px) rotate(68.6deg); animation-timing-function: linear; }
  12.06% { transform: translate(0.9px, -0.9px) rotate(90.7deg); animation-timing-function: linear; }
  13.78% { transform: translate(0.9px, -0.9px) rotate(110.15deg); animation-timing-function: linear; }
  15.51% { transform: translate(0.9px, -0.9px) rotate(129.54deg); animation-timing-function: linear; }
  17.23% { transform: translate(0.9px, -0.9px) rotate(148.89deg); animation-timing-function: linear; }
  18.95% { transform: translate(0.9px, -0.9px) rotate(168.24deg); animation-timing-function: linear; }
  20.68% { transform: translate(0.9px, -0.9px) rotate(187.8deg); animation-timing-function: linear; }
  22.4% { transform: translate(0.9px, -0.9px) rotate(208.8deg); animation-timing-function: linear; }
  24.12% { transform: translate(0.9px, -0.9px) rotate(230.06deg); animation-timing-function: linear; }
  25.85% { transform: translate(0.9px, -0.9px) rotate(249.87deg); animation-timing-function: linear; }
  27.57% { transform: translate(0.9px, -0.9px) rotate(266.53deg); animation-timing-function: linear; }
  29.29% { transform: translate(0.9px, -0.9px) rotate(279.75deg); animation-timing-function: linear; }
  31.02% { transform: translate(0.9px, -0.9px) rotate(291.67deg); animation-timing-function: linear; }
  32.74% { transform: translate(0.9px, -0.9px) rotate(301.48deg); animation-timing-function: linear; }
  34.46% { transform: translate(0.9px, -0.9px) rotate(308.17deg); animation-timing-function: linear; }
  36.18% { transform: translate(0.88px, -0.88px) rotate(311.62deg); animation-timing-function: linear; }
  37.91% { transform: translate(0.7px, -0.7px) rotate(314.69deg); animation-timing-function: linear; }
  39.63% { transform: translate(0.53px, -0.53px) rotate(322.64deg); animation-timing-function: linear; }
  41.35% { transform: translate(0.35px, -0.35px) rotate(338.01deg); animation-timing-function: linear; }
  43.08% { transform: translate(0.18px, -0.18px) rotate(353.16deg); animation-timing-function: linear; }
  44.8%, 100% { transform: none; }
}
@keyframes la-dices-tumble-back {
  0% { transform: none; animation-timing-function: linear; }
  1.94% { transform: none; animation-timing-function: linear; }
  3.88% { transform: none; animation-timing-function: linear; }
  5.82% { transform: rotate(-0.02deg); animation-timing-function: linear; }
  7.75% { transform: rotate(-1.91deg); animation-timing-function: linear; }
  9.69% { transform: rotate(-6.1deg); animation-timing-function: linear; }
  11.63% { transform: rotate(-14.74deg); animation-timing-function: linear; }
  13.57% { transform: rotate(-35.59deg); animation-timing-function: linear; }
  15.51% { transform: rotate(-62.53deg); animation-timing-function: linear; }
  17.45% { transform: rotate(-88.23deg); animation-timing-function: linear; }
  19.38% { transform: rotate(-110.15deg); animation-timing-function: linear; }
  21.32% { transform: rotate(-131.96deg); animation-timing-function: linear; }
  23.26% { transform: rotate(-153.73deg); animation-timing-function: linear; }
  25.2% { transform: rotate(-175.5deg); animation-timing-function: linear; }
  27.14% { transform: rotate(-198.16deg); animation-timing-function: linear; }
  29.08% { transform: rotate(-222.16deg); animation-timing-function: linear; }
  31.02% { transform: rotate(-245.15deg); animation-timing-function: linear; }
  32.95% { transform: rotate(-264.68deg); animation-timing-function: linear; }
  34.89% { transform: rotate(-279.75deg); animation-timing-function: linear; }
  36.83% { transform: rotate(-293.03deg); animation-timing-function: linear; }
  38.77% { transform: rotate(-303.48deg); animation-timing-function: linear; }
  40.71% { transform: rotate(-309.74deg); animation-timing-function: linear; }
  42.65% { transform: rotate(-312.98deg); animation-timing-function: linear; }
  44.58% { transform: rotate(-318.47deg); animation-timing-function: linear; }
  46.52% { transform: rotate(-333.88deg); animation-timing-function: linear; }
  48.46% { transform: rotate(-351.55deg); animation-timing-function: linear; }
  50.4%, 100% { transform: none; }
}
@keyframes la-dices-front-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.64% { opacity: 1; animation-timing-function: steps(1, end); }
  16%, 100% { opacity: 0; }
}
@keyframes la-dices-back-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.24% { opacity: 1; animation-timing-function: steps(1, end); }
  21.6%, 100% { opacity: 0; }
}
@keyframes la-dices-front-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  23.68%, 100% { opacity: 0; }
}
@keyframes la-dices-back-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  29.28%, 100% { opacity: 0; }
}
@keyframes la-dices-front-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.68% { opacity: 1; animation-timing-function: steps(1, end); }
  38%, 100% { opacity: 0; }
}
@keyframes la-dices-back-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.28% { opacity: 1; animation-timing-function: steps(1, end); }
  43.6%, 100% { opacity: 0; }
}
@keyframes la-dices-own-front-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.64% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  55.2% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  69.6% { opacity: 0; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 1; }
}
@keyframes la-dices-own-back-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.24% { opacity: 0; animation-timing-function: steps(1, end); }
  43.6% { opacity: 1; animation-timing-function: steps(1, end); }
  55.2% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  69.6% { opacity: 0; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 1; }
}
@keyframes la-dices-swap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.2% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-dices-back-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.2% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-dices-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dices .la-dices__front, .la-dices .la-dices__back, .la-dices .la-dices__fx-front-1, .la-dices .la-dices__fx-back-1, .la-dices .la-dices__fx-front-2, .la-dices .la-dices__fx-back-2, .la-dices .la-dices__fx-front-3, .la-dices .la-dices__fx-back-3, .la-dices .la-dices__own-front, .la-dices .la-dices__own-back, .la-dices .la-dices__real-back, .la-dices .la-dices__fx-back, .la-dices .la-dices__fx-ink { animation: none !important; } }
`

export function DicesIcon({ size = 24, animate, className, ...props }: DicesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-dices${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-dices-behind-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <rect className="la-dices__front" width="12" height="12" x="2" y="10" rx="2" ry="2" fill="#000" stroke="#000" strokeWidth={5.8} />
        </mask>
        <mask id={`la-dices-pips-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" strokeWidth={2.4} d="M6 18h.01M10 14h.01M15 6h.01M18 9h.01" />
        </mask>
      </defs>
      <path className="la-dices__real-back" d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" />
      <g mask={`url(#la-dices-behind-${uid})`}>
        <g className="la-dices__back">
          <path className="la-dices__fx-back" d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
          <path className="la-dices__fx-back-1" d="M14.94 9.03h.01" />
          <path className="la-dices__fx-back-2" d="M10.84 9.03h.01M14.94 9.03h.01M19.04 9.03h.01" />
          <path className="la-dices__fx-back-3" d="M14.94 4.93h.01M19.04 9.03h.01M14.94 9.03h.01M10.84 9.03h.01M14.94 13.13h.01" />
          <g className="la-dices__own-back">
            <path d="M15 6h.01" />
            <path d="M18 9h.01" />
          </g>
          <path className="la-dices__fx-ink" fill="currentColor" stroke="none" mask={`url(#la-dices-pips-${uid})`} d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
        </g>
      </g>
      <g className="la-dices__front">
        <rect width="12" height="12" x="2" y="10" rx="2" ry="2" />
        <path className="la-dices__fx-front-1" d="M5.1 13.1h.01M10.9 13.1h.01M8 16h.01M5.1 18.9h.01M10.9 18.9h.01" />
        <path className="la-dices__fx-front-2" d="M8 16h.01" />
        <path className="la-dices__fx-front-3" d="M5.1 13.1h.01M10.9 13.1h.01M5.1 18.9h.01M10.9 18.9h.01" />
        <g className="la-dices__own-front">
          <path d="M6 18h.01" />
          <path d="M10 14h.01" />
        </g>
        <rect className="la-dices__fx-ink" width="12" height="12" x="2" y="10" rx="2" ry="2" fill="currentColor" stroke="none" mask={`url(#la-dices-pips-${uid})`} />
      </g>
    </svg>
  )
}

export default DicesIcon
