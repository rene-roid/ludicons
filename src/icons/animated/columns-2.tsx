import { type SVGProps, useId } from 'react'

export interface Columns2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: two solid columns are dropped in from the top, one after another, and each one slams onto the floor and
// knocks the frame down a notch; with all two in place only the gutters stay white, and then one after another falls
// out through it.
const css = `
.la-columns-2 .la-columns-2__fx-lane-1 { opacity: 0; }
.la-columns-2 .la-columns-2__fx-lane-2 { opacity: 0; }
.la-columns-2:hover .la-columns-2__fx-lane-1, .la-columns-2.la-on .la-columns-2__fx-lane-1 { animation: la-columns-2-lane-1 1.2s both, la-columns-2-lane-1-show 1.2s both; }
.la-columns-2:hover .la-columns-2__fx-lane-2, .la-columns-2.la-on .la-columns-2__fx-lane-2 { animation: la-columns-2-lane-2 1.2s both, la-columns-2-lane-2-show 1.2s both; }
.la-columns-2:hover .la-columns-2__gutter-1, .la-columns-2.la-on .la-columns-2__gutter-1 { animation: la-columns-2-gutter-1-hide 1.2s both; }
.la-columns-2:hover .la-columns-2__frame, .la-columns-2.la-on .la-columns-2__frame { animation: la-columns-2-knock 1.2s both; }
@keyframes la-columns-2-lane-1 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  1.67% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: none; animation-timing-function: linear; }
  60% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.83%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-2-lane-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  75.83%, 100% { opacity: 0; }
}
@keyframes la-columns-2-lane-2 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  17.5% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: none; animation-timing-function: linear; }
  65% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.83%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-2-lane-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-columns-2-gutter-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28.33% { opacity: 0; animation-timing-function: steps(1, end); }
  69.58%, 100% { opacity: 1; }
}
@keyframes la-columns-2-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  16.25% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  19.58% { transform: none; animation-timing-function: steps(1, end); }
  28.33% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  32.08% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  35.42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2 .la-columns-2__fx-lane-1, .la-columns-2 .la-columns-2__fx-lane-2, .la-columns-2 .la-columns-2__gutter-1, .la-columns-2 .la-columns-2__frame { animation: none !important; } }
`

export function Columns2Icon({ size = 24, animate, className, ...props }: Columns2IconProps) {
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
      className={`la-columns-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-2-box-${uid}`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
      </defs>
      <g className="la-columns-2__frame">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-columns-2__gutter-1" d="M12 3v18" />
        <g clipPath={`url(#la-columns-2-box-${uid})`}>
          <path className="la-columns-2__fx-lane-1" fill="currentColor" stroke="none" d="M3.7 3.7h7.3v16.6H3.7z" />
          <path className="la-columns-2__fx-lane-2" fill="currentColor" stroke="none" d="M13 3.7h7.3v16.6H13z" />
        </g>
      </g>
    </svg>
  )
}

export default Columns2Icon
