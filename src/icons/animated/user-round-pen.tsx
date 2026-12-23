import { type SVGProps, useId } from 'react'

export interface UserRoundPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn from life: the person is wiped off the page and the pen, inked in solid, draws them again: once round for the
// head, then a hop down and one sweep of the wrist for the shoulders, and it goes back to its place.
const css = `
.la-user-round-pen .la-user-round-pen__pen { transform-box: view-box; transform-origin: 13px 22px; }
.la-user-round-pen .la-user-round-pen__fx-ink, .la-user-round-pen .la-user-round-pen__fx-clear { opacity: 0; }
.la-user-round-pen:hover .la-user-round-pen__pen, .la-user-round-pen.la-on .la-user-round-pen__pen { animation: la-user-round-pen-pen 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__outline, .la-user-round-pen.la-on .la-user-round-pen__outline { animation: la-user-round-pen-outline 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__fx-clear, .la-user-round-pen.la-on .la-user-round-pen__fx-clear { animation: la-user-round-pen-ink 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__fx-ink, .la-user-round-pen.la-on .la-user-round-pen__fx-ink { animation: la-user-round-pen-ink 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__body, .la-user-round-pen.la-on .la-user-round-pen__body { animation: la-user-round-pen-body 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__head, .la-user-round-pen.la-on .la-user-round-pen__head { animation: la-user-round-pen-head 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__bodygate, .la-user-round-pen.la-on .la-user-round-pen__bodygate { animation: la-user-round-pen-bodygate 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__headgate, .la-user-round-pen.la-on .la-user-round-pen__headgate { animation: la-user-round-pen-headgate 1.25s steps(1, end) both; }
@keyframes la-user-round-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  8% { transform: translate(-3.50px, -7.50px) rotate(45.0deg); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  18.00% { transform: translate(2.00px, -14.00px) rotate(98.0deg); animation-timing-function: linear; }
  20.33% { transform: translate(1.96px, -14.62px) rotate(98.0deg); animation-timing-function: linear; }
  22.67% { transform: translate(1.47px, -16.24px) rotate(98.0deg); animation-timing-function: linear; }
  25.00% { transform: translate(-0.22px, -18.16px) rotate(98.0deg); animation-timing-function: linear; }
  27.33% { transform: translate(-3.29px, -18.99px) rotate(98.0deg); animation-timing-function: linear; }
  29.67% { transform: translate(-6.56px, -17.51px) rotate(98.0deg); animation-timing-function: linear; }
  32.00% { transform: translate(-8.00px, -14.00px) rotate(98.0deg); animation-timing-function: linear; }
  34.33% { transform: translate(-6.56px, -10.49px) rotate(98.0deg); animation-timing-function: linear; }
  36.67% { transform: translate(-3.29px, -9.01px) rotate(98.0deg); animation-timing-function: linear; }
  39.00% { transform: translate(-0.22px, -9.84px) rotate(98.0deg); animation-timing-function: linear; }
  41.33% { transform: translate(1.47px, -11.76px) rotate(98.0deg); animation-timing-function: linear; }
  43.67% { transform: translate(1.96px, -13.38px) rotate(98.0deg); animation-timing-function: linear; }
  46.00% { transform: translate(2.00px, -14.00px) rotate(98.0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.00% { transform: translate(-2.13px, -8.95px) rotate(65.0deg); animation-timing-function: linear; }
  56.50% { transform: translate(-2.70px, -8.99px) rotate(62.2deg); animation-timing-function: linear; }
  59.00% { transform: translate(-4.22px, -8.91px) rotate(54.8deg); animation-timing-function: linear; }
  61.50% { transform: translate(-6.28px, -8.30px) rotate(44.4deg); animation-timing-function: linear; }
  64.00% { transform: translate(-8.34px, -6.96px) rotate(32.5deg); animation-timing-function: linear; }
  66.50% { transform: translate(-9.90px, -5.06px) rotate(20.6deg); animation-timing-function: linear; }
  69.00% { transform: translate(-10.73px, -3.08px) rotate(10.2deg); animation-timing-function: linear; }
  71.50% { transform: translate(-10.98px, -1.58px) rotate(2.8deg); animation-timing-function: linear; }
  74.00% { transform: translate(-11.00px, -1.00px) rotate(0.0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-user-round-pen-body {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  54.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.020; animation-timing-function: linear; }
  56.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.976; animation-timing-function: linear; }
  59.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.861; animation-timing-function: linear; }
  61.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.697; animation-timing-function: linear; }
  64.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.510; animation-timing-function: linear; }
  66.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.323; animation-timing-function: linear; }
  69.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.159; animation-timing-function: linear; }
  71.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.044; animation-timing-function: linear; }
  74.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-pen-head {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  18.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.020; animation-timing-function: linear; }
  20.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.000; animation-timing-function: linear; }
  22.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.944; animation-timing-function: linear; }
  25.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.861; animation-timing-function: linear; }
  27.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.756; animation-timing-function: linear; }
  29.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.636; animation-timing-function: linear; }
  32.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.510; animation-timing-function: linear; }
  34.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.384; animation-timing-function: linear; }
  36.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.264; animation-timing-function: linear; }
  39.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.159; animation-timing-function: linear; }
  41.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.076; animation-timing-function: linear; }
  43.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.020; animation-timing-function: linear; }
  46.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-pen-outline {
  0% { opacity: 1; }
  9.6% { opacity: 0; }
  82%, 100% { opacity: 1; }
}
@keyframes la-user-round-pen-ink {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-user-round-pen-bodygate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  54%, 100% { opacity: 1; }
}
@keyframes la-user-round-pen-headgate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  18%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-pen .la-user-round-pen__fx-clear, .la-user-round-pen .la-user-round-pen__outline, .la-user-round-pen .la-user-round-pen__pen, .la-user-round-pen .la-user-round-pen__fx-ink, .la-user-round-pen .la-user-round-pen__body, .la-user-round-pen .la-user-round-pen__head, .la-user-round-pen .la-user-round-pen__bodygate, .la-user-round-pen .la-user-round-pen__headgate { animation: none !important; } }
`

export function UserRoundPenIcon({ size = 24, animate, className, ...props }: UserRoundPenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bandsId = `la-user-round-pen-bands-${uid}`
  const clearId = `la-user-round-pen-clear-${uid}`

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
      className={`la-user-round-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={bandsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1.1} strokeLinecap="butt" d="m13.3 16.1 5.7 5.7M16.5 12.9l5.7 5.7" />
        </mask>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-user-round-pen__pen">
            <path className="la-user-round-pen__fx-clear" stroke="black" strokeWidth={7.2} d="m17.9 17.1 2-2" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <g className="la-user-round-pen__bodygate">
          <path className="la-user-round-pen__body" pathLength={1} d="M2 21a8 8 0 0 1 10.821-7.487" />
        </g>
        <g className="la-user-round-pen__headgate">
          <circle className="la-user-round-pen__head" pathLength={1} cx="10" cy="8" r="5" />
        </g>
      </g>
      <g className="la-user-round-pen__pen">
        <path className="la-user-round-pen__outline" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        <g mask={`url(#${bandsId})`}>
          <path className="la-user-round-pen__fx-ink" fill="currentColor" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundPenIcon
