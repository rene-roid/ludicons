import { useId, type SVGProps } from 'react'

export interface SendHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent! As in send: the paper plane is drawn back and thrown, and shoots off straight ahead until it is gone; then it comes gliding back from the
// other side with a trail behind it, turns a loop and grows as it glides home into place.
const css = `
.la-send-horizontal { overflow: visible; }
.la-send-horizontal .la-send-horizontal__plane { transform-box: view-box; transform-origin: 12px 12px; }
.la-send-horizontal .la-send-horizontal__fx-solid, .la-send-horizontal .la-send-horizontal__fx-trail { opacity: 0; }
.la-send-horizontal:hover .la-send-horizontal__plane, .la-send-horizontal.la-on .la-send-horizontal__plane { animation: la-send-horizontal-fly 1.3s both; }
.la-send-horizontal:hover .la-send-horizontal__crease, .la-send-horizontal.la-on .la-send-horizontal__crease { animation: la-send-horizontal-crease 1.3s steps(1, end) both; }
.la-send-horizontal:hover .la-send-horizontal__fx-solid, .la-send-horizontal.la-on .la-send-horizontal__fx-solid { animation: la-send-horizontal-solid 1.3s steps(1, end) both; }
.la-send-horizontal:hover .la-send-horizontal__fx-trail, .la-send-horizontal.la-on .la-send-horizontal__fx-trail { animation: la-send-horizontal-on 1.3s steps(1, end) both, la-send-horizontal-trail 1.3s linear both; }
@keyframes la-send-horizontal-fly {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  8.46% { opacity: 1; transform: translate(-1.6px, 0px) scale(.93); stroke-width: 2.1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20.77% { opacity: 1; transform: translate(21px, 0px) scale(.3); stroke-width: 3.4; animation-timing-function: steps(1, end); }
  20.85% { opacity: 0; transform: translate(21px, 0px) scale(.3); stroke-width: 3.4; animation-timing-function: steps(1, end); }
  21.92% { opacity: 1; transform: translate(-19px, 0px) rotate(0deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  25.48% { opacity: 1; transform: translate(-15.67px, 0px) rotate(0deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  29.04% { opacity: 1; transform: translate(-11.83px, 0px) rotate(0deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translate(-7.73px, 0px) rotate(0deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  36.15% { opacity: 1; transform: translate(-4.07px, -1.59px) rotate(-51deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  39.71% { opacity: 1; transform: translate(-3.08px, -5.35px) rotate(-99deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  43.27% { opacity: 1; transform: translate(-5.22px, -8.38px) rotate(-147.83deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  46.83% { opacity: 1; transform: translate(-8.66px, -8.84px) rotate(-195deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  50.38% { opacity: 1; transform: translate(-11.25px, -6.98px) rotate(-237deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  53.94% { opacity: 1; transform: translate(-11.98px, -4.16px) rotate(-273deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translate(-11.03px, -1.72px) rotate(-309deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  61.06% { opacity: 1; transform: translate(-9.17px, -0.33px) rotate(-339deg) scale(0.46); stroke-width: 2.94; animation-timing-function: linear; }
  64.62% { opacity: 1; transform: translate(-7.16px, 0px) rotate(-360deg) scale(0.59); stroke-width: 2.61; animation-timing-function: linear; }
  68.17% { opacity: 1; transform: translate(-5.39px, 0px) rotate(-360deg) scale(0.75); stroke-width: 2.3; animation-timing-function: linear; }
  71.73% { opacity: 1; transform: translate(-3.89px, 0px) rotate(-360deg) scale(0.88); stroke-width: 2.14; animation-timing-function: linear; }
  75.29% { opacity: 1; transform: translate(-2.65px, 0px) rotate(-360deg) scale(0.95); stroke-width: 2.06; animation-timing-function: linear; }
  78.85% { opacity: 1; transform: translate(-1.67px, 0px) rotate(-360deg) scale(0.98); stroke-width: 2.02; animation-timing-function: linear; }
  82.4% { opacity: 1; transform: translate(-0.92px, 0px) rotate(-360deg) scale(0.99); stroke-width: 2.01; animation-timing-function: linear; }
  85.96% { opacity: 1; transform: translate(-0.4px, 0px) rotate(-360deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  89.52% { opacity: 1; transform: translate(-0.1px, 0px) rotate(-360deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  93.08% { opacity: 1; transform: translate(0px, 0px) rotate(-360deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  93.15%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-send-horizontal-crease {
  0% { opacity: 1; }
  15.38% { opacity: 0; }
  64.62%, 100% { opacity: 1; }
}
@keyframes la-send-horizontal-solid {
  0% { opacity: 0; }
  15.38% { opacity: 1; }
  64.62%, 100% { opacity: 0; }
}
@keyframes la-send-horizontal-on {
  0% { opacity: 0; }
  29.04% { opacity: 1; }
  71.73%, 100% { opacity: 0; }
}
@keyframes la-send-horizontal-trail {
  0% { stroke-dasharray: .01 99; stroke-dashoffset: 0; }
  21.92% { stroke-dasharray: 0.01 99; stroke-dashoffset: 0; }
  25.48% { stroke-dasharray: 0.01 99; stroke-dashoffset: 0; }
  29.04% { stroke-dasharray: 3.33 99; stroke-dashoffset: 0; }
  32.6% { stroke-dasharray: 7.42 99; stroke-dashoffset: 0; }
  36.15% { stroke-dasharray: 11.55 99; stroke-dashoffset: 0; }
  39.71% { stroke-dasharray: 15 99; stroke-dashoffset: -0.57; }
  43.27% { stroke-dasharray: 15 99; stroke-dashoffset: -4.39; }
  46.83% { stroke-dasharray: 15 99; stroke-dashoffset: -7.95; }
  50.38% { stroke-dasharray: 15 99; stroke-dashoffset: -11.22; }
  53.94% { stroke-dasharray: 15 99; stroke-dashoffset: -14.19; }
  57.5% { stroke-dasharray: 15 99; stroke-dashoffset: -16.85; }
  61.06% { stroke-dasharray: 12.43 99; stroke-dashoffset: -21.57; }
  64.62% { stroke-dasharray: 8.81 99; stroke-dashoffset: -26.14; }
  68.17% { stroke-dasharray: 5.7 99; stroke-dashoffset: -29.59; }
  71.73% { stroke-dasharray: 3.08 99; stroke-dashoffset: -32.63; }
  75.29% { stroke-dasharray: 0.91 99; stroke-dashoffset: -35.43; }
  78.85% { stroke-dasharray: 0.01 99; stroke-dashoffset: -37.03; }
  82.4% { stroke-dasharray: 0.01 99; stroke-dashoffset: -37.65; }
  85.96% { stroke-dasharray: 0.01 99; stroke-dashoffset: -38.13; }
  89.52% { stroke-dasharray: 0.01 99; stroke-dashoffset: -38.42; }
  93.08%, 100% { stroke-dasharray: 0.01 99; stroke-dashoffset: -38.52; }
}
@media (prefers-reduced-motion: reduce) { .la-send-horizontal .la-send-horizontal__plane, .la-send-horizontal .la-send-horizontal__crease, .la-send-horizontal .la-send-horizontal__fx-solid, .la-send-horizontal .la-send-horizontal__fx-trail { animation: none !important; } }
`

export function SendHorizontalIcon({ size = 24, animate, className, ...props }: SendHorizontalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-send-horizontal-fold-${uid}`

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
      className={`la-send-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={foldId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={2.6} d="M22 12H6" />
        </mask>
      </defs>
      <path className="la-send-horizontal__fx-trail" strokeWidth={1.6} d="M-7 12H4.5A4.5 4.5 0 0 0 4.5 3A4.5 4.5 0 0 0 4.5 12C7 12 9.5 12 12 12" />
      <g className="la-send-horizontal__plane">
        <path d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" />
        <path className="la-send-horizontal__crease" d="M22 12H6" />
        <g className="la-send-horizontal__fx-solid" mask={`url(#${foldId})`}>
          <path className="la-send-horizontal__fx-solid-fill" fill="currentColor" d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" />
        </g>
      </g>
    </svg>
  )
}

export default SendHorizontalIcon
