import { type SVGProps, useId } from 'react'

export interface MountainSnowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Avalanche: the snow on the peaks packs solid, breaks loose and thunders down the slopes, and bursts into a
// boiling cloud at the foot of the mountain. It settles, and fresh snow draws its line across the bare rock again.
const css = `
.la-mountain-snow .la-mountain-snow__fx-snow { opacity: 0; }
.la-mountain-snow .la-mountain-snow__fx-puff-0 { opacity: 0; transform-box: view-box; transform-origin: 3.5px 22px; }
.la-mountain-snow .la-mountain-snow__fx-puff-1 { opacity: 0; transform-box: view-box; transform-origin: 7.4px 22px; }
.la-mountain-snow .la-mountain-snow__fx-puff-2 { opacity: 0; transform-box: view-box; transform-origin: 12.4px 22px; }
.la-mountain-snow .la-mountain-snow__fx-puff-3 { opacity: 0; transform-box: view-box; transform-origin: 17.2px 22px; }
.la-mountain-snow .la-mountain-snow__fx-puff-4 { opacity: 0; transform-box: view-box; transform-origin: 20.5px 22px; }
.la-mountain-snow:hover .la-mountain-snow__rock, .la-mountain-snow.la-on .la-mountain-snow__rock { animation: la-mountain-snow-rock 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__line, .la-mountain-snow.la-on .la-mountain-snow__line { animation: la-mountain-snow-line 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-snow, .la-mountain-snow.la-on .la-mountain-snow__fx-snow { animation: la-mountain-snow-fx-snow 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-puff-0, .la-mountain-snow.la-on .la-mountain-snow__fx-puff-0 { animation: la-mountain-snow-fx-puff-0 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-puff-1, .la-mountain-snow.la-on .la-mountain-snow__fx-puff-1 { animation: la-mountain-snow-fx-puff-1 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-puff-2, .la-mountain-snow.la-on .la-mountain-snow__fx-puff-2 { animation: la-mountain-snow-fx-puff-2 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-puff-3, .la-mountain-snow.la-on .la-mountain-snow__fx-puff-3 { animation: la-mountain-snow-fx-puff-3 1.26s both; }
.la-mountain-snow:hover .la-mountain-snow__fx-puff-4, .la-mountain-snow.la-on .la-mountain-snow__fx-puff-4 { animation: la-mountain-snow-fx-puff-4 1.26s both; }
@keyframes la-mountain-snow-rock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  37.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.97% { transform: none; }
  100% { transform: none; }
}
@keyframes la-mountain-snow-line {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.87% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  73.41% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.65% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-mountain-snow-fx-snow {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.76% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  13.49% { opacity: 1; transform: translate(0px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  44.44% { opacity: 1; transform: translate(0px, 17px); animation-timing-function: steps(1, end); }
  44.52% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-mountain-snow-fx-puff-0 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  38.89% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.76% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.08% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  73.89% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-mountain-snow-fx-puff-1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  34.13% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: linear; }
  60.32% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  73.89% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-mountain-snow-fx-puff-2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  30.95% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  57.14% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  73.89% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-mountain-snow-fx-puff-3 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  34.92% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.79% { opacity: 1; transform: none; animation-timing-function: linear; }
  61.11% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  73.89% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-mountain-snow-fx-puff-4 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  39.68% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.56% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.87% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  73.89% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-mountain-snow .la-mountain-snow__rock, .la-mountain-snow .la-mountain-snow__line, .la-mountain-snow .la-mountain-snow__fx-snow, .la-mountain-snow .la-mountain-snow__fx-puff-0, .la-mountain-snow .la-mountain-snow__fx-puff-1, .la-mountain-snow .la-mountain-snow__fx-puff-2, .la-mountain-snow .la-mountain-snow__fx-puff-3, .la-mountain-snow .la-mountain-snow__fx-puff-4 { animation: none !important; } }
`

export function MountainSnowIcon({ size = 24, animate, className, ...props }: MountainSnowIconProps) {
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
      className={`la-mountain-snow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-mountain-snow-rock-${uid}`}>
          <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
        </clipPath>
      </defs>
      <g className="la-mountain-snow__rock">
        <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
        <g clipPath={`url(#la-mountain-snow-rock-${uid})`}>
          <path className="la-mountain-snow__fx-snow" fill="currentColor" stroke="none" d="M-1 12.2 4.557 12.585l3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114L26 11.4V-1H-1z" />
        </g>
      </g>
      <path className="la-mountain-snow__line" pathLength={1} d="m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114" />
      <g fill="currentColor" stroke="none">
        <circle className="la-mountain-snow__fx-puff-0" cx="3.5" cy="19.6" r="3" />
        <path className="la-mountain-snow__fx-puff-1" d="M3.6 17.2a3.8 3.8 0 0 1 7.6 0V22H3.6z" />
        <path className="la-mountain-snow__fx-puff-2" d="M7.7 15.8a4.7 4.7 0 0 1 9.4 0V22H7.7z" />
        <path className="la-mountain-snow__fx-puff-3" d="M13.5 17.4a3.7 3.7 0 0 1 7.4 0V22H13.5z" />
        <circle className="la-mountain-snow__fx-puff-4" cx="20.5" cy="19.7" r="2.9" />
      </g>
    </svg>
  )
}

export default MountainSnowIcon
