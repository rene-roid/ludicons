import { type SVGProps, useId } from 'react'

export interface UserPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn from life: the person is wiped off the page and the pen, inked in solid, draws them again: once round for the
// head, then a hop down and one sweep of the wrist for the shoulders, and it goes back to its place.
const css = `
.la-user-pen .la-user-pen__pen { transform-box: view-box; transform-origin: 13px 22px; }
.la-user-pen .la-user-pen__fx-ink, .la-user-pen .la-user-pen__fx-clear { opacity: 0; }
.la-user-pen:hover .la-user-pen__pen, .la-user-pen.la-on .la-user-pen__pen { animation: la-user-pen-pen 1.25s both; }
.la-user-pen:hover .la-user-pen__outline, .la-user-pen.la-on .la-user-pen__outline { animation: la-user-pen-outline 1.25s steps(1, end) both; }
.la-user-pen:hover .la-user-pen__fx-clear, .la-user-pen.la-on .la-user-pen__fx-clear { animation: la-user-pen-ink 1.25s steps(1, end) both; }
.la-user-pen:hover .la-user-pen__fx-ink, .la-user-pen.la-on .la-user-pen__fx-ink { animation: la-user-pen-ink 1.25s steps(1, end) both; }
.la-user-pen:hover .la-user-pen__body, .la-user-pen.la-on .la-user-pen__body { animation: la-user-pen-body 1.25s both; }
.la-user-pen:hover .la-user-pen__head, .la-user-pen.la-on .la-user-pen__head { animation: la-user-pen-head 1.25s both; }
.la-user-pen:hover .la-user-pen__bodygate, .la-user-pen.la-on .la-user-pen__bodygate { animation: la-user-pen-bodygate 1.25s steps(1, end) both; }
.la-user-pen:hover .la-user-pen__headgate, .la-user-pen.la-on .la-user-pen__headgate { animation: la-user-pen-headgate 1.25s steps(1, end) both; }
@keyframes la-user-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  8% { transform: translate(-3.50px, -7.50px) rotate(45.0deg); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  18.00% { transform: translate(1.00px, -15.00px) rotate(105.0deg); animation-timing-function: linear; }
  20.33% { transform: translate(0.97px, -15.49px) rotate(105.0deg); animation-timing-function: linear; }
  22.67% { transform: translate(0.57px, -16.80px) rotate(105.0deg); animation-timing-function: linear; }
  25.00% { transform: translate(-0.78px, -18.33px) rotate(105.0deg); animation-timing-function: linear; }
  27.33% { transform: translate(-3.23px, -18.99px) rotate(105.0deg); animation-timing-function: linear; }
  29.67% { transform: translate(-5.85px, -17.81px) rotate(105.0deg); animation-timing-function: linear; }
  32.00% { transform: translate(-7.00px, -15.00px) rotate(105.0deg); animation-timing-function: linear; }
  34.33% { transform: translate(-5.85px, -12.19px) rotate(105.0deg); animation-timing-function: linear; }
  36.67% { transform: translate(-3.23px, -11.01px) rotate(105.0deg); animation-timing-function: linear; }
  39.00% { transform: translate(-0.78px, -11.67px) rotate(105.0deg); animation-timing-function: linear; }
  41.33% { transform: translate(0.57px, -13.20px) rotate(105.0deg); animation-timing-function: linear; }
  43.67% { transform: translate(0.97px, -14.51px) rotate(105.0deg); animation-timing-function: linear; }
  46.00% { transform: translate(1.00px, -15.00px) rotate(105.0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.00% { transform: translate(-1.50px, -7.00px) rotate(65.0deg); animation-timing-function: linear; }
  56.50% { transform: translate(-2.05px, -7.00px) rotate(62.2deg); animation-timing-function: linear; }
  59.00% { transform: translate(-3.50px, -7.00px) rotate(54.8deg); animation-timing-function: linear; }
  61.50% { transform: translate(-5.54px, -7.00px) rotate(44.4deg); animation-timing-function: linear; }
  64.00% { transform: translate(-7.82px, -6.56px) rotate(32.5deg); animation-timing-function: linear; }
  66.50% { transform: translate(-9.49px, -4.96px) rotate(20.6deg); animation-timing-function: linear; }
  69.00% { transform: translate(-10.00px, -3.00px) rotate(10.2deg); animation-timing-function: linear; }
  71.50% { transform: translate(-10.00px, -1.55px) rotate(2.8deg); animation-timing-function: linear; }
  74.00% { transform: translate(-10.00px, -1.00px) rotate(0.0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-user-pen-body {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  54.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.020; animation-timing-function: linear; }
  56.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.976; animation-timing-function: linear; }
  59.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.861; animation-timing-function: linear; }
  61.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.697; animation-timing-function: linear; }
  64.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.510; animation-timing-function: linear; }
  66.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.323; animation-timing-function: linear; }
  69.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.159; animation-timing-function: linear; }
  71.50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.044; animation-timing-function: linear; }
  74.00% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.000; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-pen-head {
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
@keyframes la-user-pen-outline {
  0% { opacity: 1; }
  9.6% { opacity: 0; }
  82%, 100% { opacity: 1; }
}
@keyframes la-user-pen-ink {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-user-pen-bodygate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  54%, 100% { opacity: 1; }
}
@keyframes la-user-pen-headgate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  18%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-pen .la-user-pen__fx-clear, .la-user-pen .la-user-pen__outline, .la-user-pen .la-user-pen__pen, .la-user-pen .la-user-pen__fx-ink, .la-user-pen .la-user-pen__body, .la-user-pen .la-user-pen__head, .la-user-pen .la-user-pen__bodygate, .la-user-pen .la-user-pen__headgate { animation: none !important; } }
`

export function UserPenIcon({ size = 24, animate, className, ...props }: UserPenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bandsId = `la-user-pen-bands-${uid}`
  const clearId = `la-user-pen-clear-${uid}`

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
      className={`la-user-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
          <g className="la-user-pen__pen">
            <path className="la-user-pen__fx-clear" stroke="black" strokeWidth={7.2} d="m17.9 17.1 2-2" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <g className="la-user-pen__bodygate">
          <path className="la-user-pen__body" pathLength={1} d="M11.5 15H7a4 4 0 0 0-4 4v2" />
        </g>
        <g className="la-user-pen__headgate">
          <circle className="la-user-pen__head" pathLength={1} cx="10" cy="7" r="4" />
        </g>
      </g>
      <g className="la-user-pen__pen">
        <path className="la-user-pen__outline" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        <g mask={`url(#${bandsId})`}>
          <path className="la-user-pen__fx-ink" fill="currentColor" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </g>
      </g>
    </svg>
  )
}

export default UserPenIcon
