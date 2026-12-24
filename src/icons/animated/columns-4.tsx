import { type SVGProps, useId } from 'react'

export interface Columns4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: four solid columns are dropped in from the top, one after another, and each one slams onto the floor and
// knocks the frame down a notch; with all four in place only the gutters stay white, and then one after another
// falls out through it.
const css = `
.la-columns-4 .la-columns-4__fx-lane-1 { opacity: 0; }
.la-columns-4 .la-columns-4__fx-lane-2 { opacity: 0; }
.la-columns-4 .la-columns-4__fx-lane-3 { opacity: 0; }
.la-columns-4 .la-columns-4__fx-lane-4 { opacity: 0; }
.la-columns-4:hover .la-columns-4__fx-lane-1, .la-columns-4.la-on .la-columns-4__fx-lane-1 { animation: la-columns-4-lane-1 1.2s both, la-columns-4-lane-1-show 1.2s both; }
.la-columns-4:hover .la-columns-4__fx-lane-2, .la-columns-4.la-on .la-columns-4__fx-lane-2 { animation: la-columns-4-lane-2 1.2s both, la-columns-4-lane-2-show 1.2s both; }
.la-columns-4:hover .la-columns-4__fx-lane-3, .la-columns-4.la-on .la-columns-4__fx-lane-3 { animation: la-columns-4-lane-3 1.2s both, la-columns-4-lane-3-show 1.2s both; }
.la-columns-4:hover .la-columns-4__fx-lane-4, .la-columns-4.la-on .la-columns-4__fx-lane-4 { animation: la-columns-4-lane-4 1.2s both, la-columns-4-lane-4-show 1.2s both; }
.la-columns-4:hover .la-columns-4__gutter-1, .la-columns-4.la-on .la-columns-4__gutter-1 { animation: la-columns-4-gutter-1-hide 1.2s both; }
.la-columns-4:hover .la-columns-4__gutter-2, .la-columns-4.la-on .la-columns-4__gutter-2 { animation: la-columns-4-gutter-2-hide 1.2s both; }
.la-columns-4:hover .la-columns-4__gutter-3, .la-columns-4.la-on .la-columns-4__gutter-3 { animation: la-columns-4-gutter-3-hide 1.2s both; }
.la-columns-4:hover .la-columns-4__frame, .la-columns-4.la-on .la-columns-4__frame { animation: la-columns-4-knock 1.2s both; }
@keyframes la-columns-4-lane-1 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  1.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: none; animation-timing-function: linear; }
  62.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.33%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-4-lane-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-columns-4-lane-2 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  11.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.5% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-4-lane-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-columns-4-lane-3 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  21.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: none; animation-timing-function: linear; }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-4-lane-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@keyframes la-columns-4-lane-4 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  31.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.5% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-4-lane-4-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-columns-4-gutter-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22.5% { opacity: 0; animation-timing-function: steps(1, end); }
  72.08%, 100% { opacity: 1; }
}
@keyframes la-columns-4-gutter-2-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5% { opacity: 0; animation-timing-function: steps(1, end); }
  76.25%, 100% { opacity: 1; }
}
@keyframes la-columns-4-gutter-3-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.5% { opacity: 0; animation-timing-function: steps(1, end); }
  80.42%, 100% { opacity: 1; }
}
@keyframes la-columns-4-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  16.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  19.58% { transform: none; animation-timing-function: steps(1, end); }
  22.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  26.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  29.58% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  36.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  39.58% { transform: none; animation-timing-function: steps(1, end); }
  42.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  46.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  49.58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-4 .la-columns-4__fx-lane-1, .la-columns-4 .la-columns-4__fx-lane-2, .la-columns-4 .la-columns-4__fx-lane-3, .la-columns-4 .la-columns-4__fx-lane-4, .la-columns-4 .la-columns-4__gutter-1, .la-columns-4 .la-columns-4__gutter-2, .la-columns-4 .la-columns-4__gutter-3, .la-columns-4 .la-columns-4__frame { animation: none !important; } }
`

export function Columns4Icon({ size = 24, animate, className, ...props }: Columns4IconProps) {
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
      className={`la-columns-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-4-box-${uid}`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
      </defs>
      <g className="la-columns-4__frame">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-columns-4__gutter-1" d="M7.5 3v18" />
        <path className="la-columns-4__gutter-2" d="M12 3v18" />
        <path className="la-columns-4__gutter-3" d="M16.5 3v18" />
        <g clipPath={`url(#la-columns-4-box-${uid})`}>
          <path className="la-columns-4__fx-lane-1" fill="currentColor" stroke="none" d="M3.7 3.7h3v16.6H3.7z" />
          <path className="la-columns-4__fx-lane-2" fill="currentColor" stroke="none" d="M8.3 3.7h2.9v16.6H8.3z" />
          <path className="la-columns-4__fx-lane-3" fill="currentColor" stroke="none" d="M12.8 3.7h2.9v16.6H12.8z" />
          <path className="la-columns-4__fx-lane-4" fill="currentColor" stroke="none" d="M17.3 3.7h3v16.6H17.3z" />
        </g>
      </g>
    </svg>
  )
}

export default Columns4Icon
