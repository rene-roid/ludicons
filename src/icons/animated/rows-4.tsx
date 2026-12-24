import { type SVGProps, useId } from 'react'

export interface Rows4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: four solid rows are shot in from the left, one after another, and each one slams into the right wall and
// knocks the frame over a notch; with all four in place only the gutters stay white, and then one after another runs
// out through it.
const css = `
.la-rows-4 .la-rows-4__fx-lane-1 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-2 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-3 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-4 { opacity: 0; }
.la-rows-4:hover .la-rows-4__fx-lane-1, .la-rows-4.la-on .la-rows-4__fx-lane-1 { animation: la-rows-4-lane-1 1.2s both, la-rows-4-lane-1-show 1.2s both; }
.la-rows-4:hover .la-rows-4__fx-lane-2, .la-rows-4.la-on .la-rows-4__fx-lane-2 { animation: la-rows-4-lane-2 1.2s both, la-rows-4-lane-2-show 1.2s both; }
.la-rows-4:hover .la-rows-4__fx-lane-3, .la-rows-4.la-on .la-rows-4__fx-lane-3 { animation: la-rows-4-lane-3 1.2s both, la-rows-4-lane-3-show 1.2s both; }
.la-rows-4:hover .la-rows-4__fx-lane-4, .la-rows-4.la-on .la-rows-4__fx-lane-4 { animation: la-rows-4-lane-4 1.2s both, la-rows-4-lane-4-show 1.2s both; }
.la-rows-4:hover .la-rows-4__gutter-1, .la-rows-4.la-on .la-rows-4__gutter-1 { animation: la-rows-4-gutter-1-hide 1.2s both; }
.la-rows-4:hover .la-rows-4__gutter-2, .la-rows-4.la-on .la-rows-4__gutter-2 { animation: la-rows-4-gutter-2-hide 1.2s both; }
.la-rows-4:hover .la-rows-4__gutter-3, .la-rows-4.la-on .la-rows-4__gutter-3 { animation: la-rows-4-gutter-3-hide 1.2s both; }
.la-rows-4:hover .la-rows-4__frame, .la-rows-4.la-on .la-rows-4__frame { animation: la-rows-4-knock 1.2s both; }
@keyframes la-rows-4-lane-1 {
  0% { transform: translate(-17px, 0px); animation-timing-function: linear; }
  1.67% { transform: translate(-17px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: none; animation-timing-function: linear; }
  62.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.33%, 100% { transform: translate(17px, 0px); }
}
@keyframes la-rows-4-lane-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-rows-4-lane-2 {
  0% { transform: translate(-17px, 0px); animation-timing-function: linear; }
  11.67% { transform: translate(-17px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.5% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5%, 100% { transform: translate(17px, 0px); }
}
@keyframes la-rows-4-lane-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-rows-4-lane-3 {
  0% { transform: translate(-17px, 0px); animation-timing-function: linear; }
  21.67% { transform: translate(-17px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: none; animation-timing-function: linear; }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: translate(17px, 0px); }
}
@keyframes la-rows-4-lane-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@keyframes la-rows-4-lane-4 {
  0% { transform: translate(-17px, 0px); animation-timing-function: linear; }
  31.67% { transform: translate(-17px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.5% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: translate(17px, 0px); }
}
@keyframes la-rows-4-lane-4-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-rows-4-gutter-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22.5% { opacity: 0; animation-timing-function: steps(1, end); }
  72.08%, 100% { opacity: 1; }
}
@keyframes la-rows-4-gutter-2-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  76.25%, 100% { opacity: 1; }
}
@keyframes la-rows-4-gutter-3-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.5% { opacity: 0; animation-timing-function: steps(1, end); }
  80.42%, 100% { opacity: 1; }
}
@keyframes la-rows-4-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  16.25% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  19.58% { transform: none; animation-timing-function: steps(1, end); }
  22.5% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  26.25% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  29.58% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  36.25% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  39.58% { transform: none; animation-timing-function: steps(1, end); }
  42.5% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  46.25% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  49.58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rows-4 .la-rows-4__fx-lane-1, .la-rows-4 .la-rows-4__fx-lane-2, .la-rows-4 .la-rows-4__fx-lane-3, .la-rows-4 .la-rows-4__fx-lane-4, .la-rows-4 .la-rows-4__gutter-1, .la-rows-4 .la-rows-4__gutter-2, .la-rows-4 .la-rows-4__gutter-3, .la-rows-4 .la-rows-4__frame { animation: none !important; } }
`

export function Rows4Icon({ size = 24, animate, className, ...props }: Rows4IconProps) {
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
      className={`la-rows-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-rows-4-box-${uid}`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
      </defs>
      <g className="la-rows-4__frame">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-rows-4__gutter-1" d="M21 7.5H3" />
        <path className="la-rows-4__gutter-2" d="M21 12H3" />
        <path className="la-rows-4__gutter-3" d="M21 16.5H3" />
        <g clipPath={`url(#la-rows-4-box-${uid})`}>
          <path className="la-rows-4__fx-lane-1" fill="currentColor" stroke="none" d="M3.7 3.7h16.6v3H3.7z" />
          <path className="la-rows-4__fx-lane-2" fill="currentColor" stroke="none" d="M3.7 8.3h16.6v2.9H3.7z" />
          <path className="la-rows-4__fx-lane-3" fill="currentColor" stroke="none" d="M3.7 12.8h16.6v2.9H3.7z" />
          <path className="la-rows-4__fx-lane-4" fill="currentColor" stroke="none" d="M3.7 17.3h16.6v3H3.7z" />
        </g>
      </g>
    </svg>
  )
}

export default Rows4Icon
