import { type SVGProps, useId } from 'react'

export interface Columns3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: three solid columns are dropped in from the top, one after another, and each one slams onto the floor
// and knocks the frame down a notch; with all three in place only the gutters stay white, and then one after another
// falls out through it.
const css = `
.la-columns-3 .la-columns-3__fx-lane-1 { opacity: 0; }
.la-columns-3 .la-columns-3__fx-lane-2 { opacity: 0; }
.la-columns-3 .la-columns-3__fx-lane-3 { opacity: 0; }
.la-columns-3:hover .la-columns-3__fx-lane-1, .la-columns-3.la-on .la-columns-3__fx-lane-1 { animation: la-columns-3-lane-1 1.2s both, la-columns-3-lane-1-show 1.2s both; }
.la-columns-3:hover .la-columns-3__fx-lane-2, .la-columns-3.la-on .la-columns-3__fx-lane-2 { animation: la-columns-3-lane-2 1.2s both, la-columns-3-lane-2-show 1.2s both; }
.la-columns-3:hover .la-columns-3__fx-lane-3, .la-columns-3.la-on .la-columns-3__fx-lane-3 { animation: la-columns-3-lane-3 1.2s both, la-columns-3-lane-3-show 1.2s both; }
.la-columns-3:hover .la-columns-3__gutter-1, .la-columns-3.la-on .la-columns-3__gutter-1 { animation: la-columns-3-gutter-1-hide 1.2s both; }
.la-columns-3:hover .la-columns-3__gutter-2, .la-columns-3.la-on .la-columns-3__gutter-2 { animation: la-columns-3-gutter-2-hide 1.2s both; }
.la-columns-3:hover .la-columns-3__frame, .la-columns-3.la-on .la-columns-3__frame { animation: la-columns-3-knock 1.2s both; }
@keyframes la-columns-3-lane-1 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  1.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: none; animation-timing-function: linear; }
  61.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-lane-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 0; }
}
@keyframes la-columns-3-lane-2 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  14.17% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-lane-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.17% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-columns-3-lane-3 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  26.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5% { transform: none; animation-timing-function: linear; }
  71.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-lane-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 0; }
}
@keyframes la-columns-3-gutter-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  71.25%, 100% { opacity: 1; }
}
@keyframes la-columns-3-gutter-2-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  37.5% { opacity: 0; animation-timing-function: steps(1, end); }
  76.25%, 100% { opacity: 1; }
}
@keyframes la-columns-3-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  16.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  19.58% { transform: none; animation-timing-function: steps(1, end); }
  25% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  28.75% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  32.08% { transform: none; animation-timing-function: steps(1, end); }
  37.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  41.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  44.58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3 .la-columns-3__fx-lane-1, .la-columns-3 .la-columns-3__fx-lane-2, .la-columns-3 .la-columns-3__fx-lane-3, .la-columns-3 .la-columns-3__gutter-1, .la-columns-3 .la-columns-3__gutter-2, .la-columns-3 .la-columns-3__frame { animation: none !important; } }
`

export function Columns3Icon({ size = 24, animate, className, ...props }: Columns3IconProps) {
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
      className={`la-columns-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-3-box-${uid}`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
      </defs>
      <g className="la-columns-3__frame">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-columns-3__gutter-1" d="M9 3v18" />
        <path className="la-columns-3__gutter-2" d="M15 3v18" />
        <g clipPath={`url(#la-columns-3-box-${uid})`}>
          <path className="la-columns-3__fx-lane-1" fill="currentColor" stroke="none" d="M3.7 3.7h4.3v16.6H3.7z" />
          <path className="la-columns-3__fx-lane-2" fill="currentColor" stroke="none" d="M10 3.7h4v16.6H10z" />
          <path className="la-columns-3__fx-lane-3" fill="currentColor" stroke="none" d="M16 3.7h4.3v16.6H16z" />
        </g>
      </g>
    </svg>
  )
}

export default Columns3Icon
