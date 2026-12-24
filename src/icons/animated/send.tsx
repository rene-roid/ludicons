import { useId, type SVGProps } from 'react'

export interface SendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent! Shared by send and send-horizontal: the paper plane is drawn back and thrown, and shoots off up and away until it is gone; then it comes gliding back from the
// other side with a trail behind it, turns a loop and grows as it glides home into place.
const css = `
.la-send { overflow: visible; }
.la-send .la-send__plane { transform-box: view-box; transform-origin: 12px 12px; }
.la-send .la-send__fx-solid, .la-send .la-send__fx-trail { opacity: 0; }
.la-send:hover .la-send__plane, .la-send.la-on .la-send__plane { animation: la-send-fly 1.3s both; }
.la-send:hover .la-send__crease, .la-send.la-on .la-send__crease { animation: la-send-crease 1.3s steps(1, end) both; }
.la-send:hover .la-send__fx-solid, .la-send.la-on .la-send__fx-solid { animation: la-send-solid 1.3s steps(1, end) both; }
.la-send:hover .la-send__fx-trail, .la-send.la-on .la-send__fx-trail { animation: la-send-on 1.3s steps(1, end) both, la-send-trail 1.3s linear both; }
@keyframes la-send-fly {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  8.46% { opacity: 1; transform: translate(-1.13px, 1.13px) scale(.93); stroke-width: 2.1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20.77% { opacity: 1; transform: translate(15px, -15px) scale(.3); stroke-width: 3.4; animation-timing-function: steps(1, end); }
  20.85% { opacity: 0; transform: translate(15px, -15px) scale(.3); stroke-width: 3.4; animation-timing-function: steps(1, end); }
  21.92% { opacity: 1; transform: translate(-19px, 5.1px) rotate(45deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  25.48% { opacity: 1; transform: translate(-15.52px, 5.1px) rotate(45deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  29.04% { opacity: 1; transform: translate(-11.49px, 5.1px) rotate(45deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translate(-7.21px, 5.1px) rotate(45deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  36.15% { opacity: 1; transform: translate(-3.13px, 4.06px) rotate(6deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  39.71% { opacity: 1; transform: translate(-1.51px, 0.35px) rotate(-48deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  43.27% { opacity: 1; transform: translate(-3.37px, -3.05px) rotate(-99.72deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  46.83% { opacity: 1; transform: translate(-6.91px, -3.81px) rotate(-145.16deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  50.38% { opacity: 1; transform: translate(-9.69px, -1.97px) rotate(-192deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  53.94% { opacity: 1; transform: translate(-10.48px, 0.97px) rotate(-228deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translate(-9.44px, 3.5px) rotate(-264deg) scale(0.44); stroke-width: 3.02; animation-timing-function: linear; }
  61.06% { opacity: 1; transform: translate(-7.43px, 4.87px) rotate(-294.74deg) scale(0.47); stroke-width: 2.91; animation-timing-function: linear; }
  64.62% { opacity: 1; transform: translate(-5.3px, 5.04px) rotate(-323.27deg) scale(0.61); stroke-width: 2.57; animation-timing-function: linear; }
  68.17% { opacity: 1; transform: translate(-3.63px, 4.3px) rotate(-352.34deg) scale(0.77); stroke-width: 2.28; animation-timing-function: linear; }
  71.73% { opacity: 1; transform: translate(-2.55px, 3.17px) rotate(-366.15deg) scale(0.88); stroke-width: 2.13; animation-timing-function: linear; }
  75.29% { opacity: 1; transform: translate(-1.77px, 2.14px) rotate(-368.55deg) scale(0.95); stroke-width: 2.05; animation-timing-function: linear; }
  78.85% { opacity: 1; transform: translate(-1.15px, 1.31px) rotate(-366.78deg) scale(0.98); stroke-width: 2.02; animation-timing-function: linear; }
  82.4% { opacity: 1; transform: translate(-0.66px, 0.71px) rotate(-363.94deg) scale(0.99); stroke-width: 2.01; animation-timing-function: linear; }
  85.96% { opacity: 1; transform: translate(-0.29px, 0.3px) rotate(-361.2deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  89.52% { opacity: 1; transform: translate(-0.07px, 0.07px) rotate(-361.2deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  93.08% { opacity: 1; transform: translate(0px, 0px) rotate(-360deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  93.15%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-send-crease {
  0% { opacity: 1; }
  15.38% { opacity: 0; }
  64.62%, 100% { opacity: 1; }
}
@keyframes la-send-solid {
  0% { opacity: 0; }
  15.38% { opacity: 1; }
  64.62%, 100% { opacity: 0; }
}
@keyframes la-send-on {
  0% { opacity: 0; }
  29.04% { opacity: 1; }
  71.73%, 100% { opacity: 0; }
}
@keyframes la-send-trail {
  0% { stroke-dasharray: .01 99; stroke-dashoffset: 0; }
  21.92% { stroke-dasharray: 0.01 99; stroke-dashoffset: 0; }
  25.48% { stroke-dasharray: 0.01 99; stroke-dashoffset: 0; }
  29.04% { stroke-dasharray: 3.66 99; stroke-dashoffset: 0; }
  32.6% { stroke-dasharray: 7.95 99; stroke-dashoffset: 0; }
  36.15% { stroke-dasharray: 12.27 99; stroke-dashoffset: 0; }
  39.71% { stroke-dasharray: 15 99; stroke-dashoffset: -1.47; }
  43.27% { stroke-dasharray: 15 99; stroke-dashoffset: -5.47; }
  46.83% { stroke-dasharray: 15 99; stroke-dashoffset: -9.2; }
  50.38% { stroke-dasharray: 15 99; stroke-dashoffset: -12.62; }
  53.94% { stroke-dasharray: 15 99; stroke-dashoffset: -15.72; }
  57.5% { stroke-dasharray: 15 99; stroke-dashoffset: -18.5; }
  61.06% { stroke-dasharray: 11.98 99; stroke-dashoffset: -23.69; }
  64.62% { stroke-dasharray: 8.47 99; stroke-dashoffset: -28.2; }
  68.17% { stroke-dasharray: 5.45 99; stroke-dashoffset: -31.67; }
  71.73% { stroke-dasharray: 2.89 99; stroke-dashoffset: -34.77; }
  75.29% { stroke-dasharray: 0.78 99; stroke-dashoffset: -37.6; }
  78.85% { stroke-dasharray: 0.01 99; stroke-dashoffset: -39.13; }
  82.4% { stroke-dasharray: 0.01 99; stroke-dashoffset: -39.79; }
  85.96% { stroke-dasharray: 0.01 99; stroke-dashoffset: -40.3; }
  89.52% { stroke-dasharray: 0.01 99; stroke-dashoffset: -40.61; }
  93.08%, 100% { stroke-dasharray: 0.01 99; stroke-dashoffset: -40.71; }
}
@media (prefers-reduced-motion: reduce) { .la-send .la-send__plane, .la-send .la-send__crease, .la-send .la-send__fx-solid, .la-send .la-send__fx-trail { animation: none !important; } }
`

export function SendIcon({ size = 24, animate, className, ...props }: SendIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-send-fold-${uid}`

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
      className={`la-send${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={foldId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={2.6} d="M20.7 3.3 9.34 14.66" />
        </mask>
      </defs>
      <path className="la-send__fx-trail" strokeWidth={1.6} d="M-7 17.1H6A4.5 4.5 0 0 0 6 8.1A4.5 4.5 0 0 0 6 17.1C9 17.1 9.6 14.4 12 12" />
      <g className="la-send__plane">
        <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        <path className="la-send__crease" d="M20.7 3.3 9.34 14.66" />
        <g className="la-send__fx-solid" mask={`url(#${foldId})`}>
          <path className="la-send__fx-solid-fill" fill="currentColor" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        </g>
      </g>
    </svg>
  )
}

export default SendIcon
