import type { SVGProps } from 'react'

export interface UserRoundPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Self-portrait: the drawing is wiped, the pen fills with ink, drops onto the shoulder line and draws the person back
// in, first the shoulders, then swinging round to run the circle of the head, and goes back to its place.
const css = `
.la-user-round-pen .la-user-round-pen__pen { transform-box: view-box; transform-origin: 13px 22px; }
.la-user-round-pen .la-user-round-pen__fx-ink { opacity: 0; }
.la-user-round-pen:hover .la-user-round-pen__pen, .la-user-round-pen.la-on .la-user-round-pen__pen { animation: la-user-round-pen-pen 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__fx-ink, .la-user-round-pen.la-on .la-user-round-pen__fx-ink { animation: la-user-round-pen-ink 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__body, .la-user-round-pen.la-on .la-user-round-pen__body { animation: la-user-round-pen-body 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__head, .la-user-round-pen.la-on .la-user-round-pen__head { animation: la-user-round-pen-head 1.25s both; }
.la-user-round-pen:hover .la-user-round-pen__bodygate, .la-user-round-pen.la-on .la-user-round-pen__bodygate { animation: la-user-round-pen-bodygate 1.25s steps(1, end) both; }
.la-user-round-pen:hover .la-user-round-pen__headgate, .la-user-round-pen.la-on .la-user-round-pen__headgate { animation: la-user-round-pen-headgate 1.25s steps(1, end) both; }
@keyframes la-user-round-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { transform: translate(-0.18px, -8.49px) rotate(0deg); animation-timing-function: linear; }
  18.4% { transform: translate(-1px, -8.75px) rotate(0deg); animation-timing-function: linear; }
  21.6% { transform: translate(-3.55px, -8.98px) rotate(0deg); animation-timing-function: linear; }
  24.8% { transform: translate(-7.55px, -7.58px) rotate(0deg); animation-timing-function: linear; }
  28% { transform: translate(-10.27px, -4.33px) rotate(0deg); animation-timing-function: linear; }
  31.2% { transform: translate(-10.95px, -1.86px) rotate(0deg); animation-timing-function: linear; }
  34.4% { transform: translate(-11px, -1px) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.2% { transform: translate(2px, -14px) rotate(108deg); animation-timing-function: linear; }
  46.08% { transform: translate(1.96px, -14.63px) rotate(107.87deg); animation-timing-function: linear; }
  48.96% { transform: translate(1.38px, -16.41px) rotate(106.02deg); animation-timing-function: linear; }
  51.84% { transform: translate(-0.87px, -18.52px) rotate(98.81deg); animation-timing-function: linear; }
  54.72% { transform: translate(-5.13px, -18.52px) rotate(85.19deg); animation-timing-function: linear; }
  57.6% { transform: translate(-8px, -14px) rotate(76deg); animation-timing-function: linear; }
  60.48% { transform: translate(-5.13px, -9.48px) rotate(85.19deg); animation-timing-function: linear; }
  63.36% { transform: translate(-0.87px, -9.48px) rotate(98.81deg); animation-timing-function: linear; }
  66.24% { transform: translate(1.38px, -11.59px) rotate(106.02deg); animation-timing-function: linear; }
  69.12% { transform: translate(1.96px, -13.37px) rotate(107.87deg); animation-timing-function: linear; }
  72% { transform: translate(2px, -14px) rotate(108deg); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  80.8% { transform: translate(-3px, -6px) rotate(48deg); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-pen-body {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  15.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: linear; }
  21.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.82; animation-timing-function: linear; }
  24.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.53; animation-timing-function: linear; }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.23; animation-timing-function: linear; }
  31.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.06; animation-timing-function: linear; }
  34.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-pen-head {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  43.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  46.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: linear; }
  48.96% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: linear; }
  51.84% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.86; animation-timing-function: linear; }
  54.72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.71; animation-timing-function: linear; }
  57.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.53; animation-timing-function: linear; }
  60.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.34; animation-timing-function: linear; }
  63.36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.19; animation-timing-function: linear; }
  66.24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.08; animation-timing-function: linear; }
  69.12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.02; animation-timing-function: linear; }
  72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-pen-ink {
  0% { opacity: 0; }
  9.6% { opacity: 1; }
  80.8% { opacity: 0; }
}
@keyframes la-user-round-pen-bodygate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  15.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-round-pen-headgate {
  0% { opacity: 1; }
  11.2% { opacity: 0; }
  43.2% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-pen .la-user-round-pen__pen, .la-user-round-pen .la-user-round-pen__fx-ink, .la-user-round-pen .la-user-round-pen__body, .la-user-round-pen .la-user-round-pen__head, .la-user-round-pen .la-user-round-pen__bodygate, .la-user-round-pen .la-user-round-pen__headgate { animation: none !important; } }
`

export function UserRoundPenIcon({ size = 24, animate, className, ...props }: UserRoundPenIconProps) {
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
      <g className="la-user-round-pen__bodygate">
        <path className="la-user-round-pen__body" pathLength={1} d="M2 21a8 8 0 0 1 10.821-7.487" />
      </g>
      <g className="la-user-round-pen__pen">
        <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        <path className="la-user-round-pen__fx-ink" fill="currentColor" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      </g>
      <g className="la-user-round-pen__headgate">
        <circle className="la-user-round-pen__head" pathLength={1} cx="10" cy="8" r="5" />
      </g>
    </svg>
  )
}

export default UserRoundPenIcon
