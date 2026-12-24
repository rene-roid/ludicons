import { type SVGProps, useId } from 'react'

export interface Columns3CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog works the columns: with every click it lets one solid column drop in from the top, which slams onto the
// floor and knocks the frame down a notch, until all three stand there; then it whirls back and they fall out
// through the floor.
const css = `
.la-columns-3-cog .la-columns-3-cog__fx-lane-1 { opacity: 0; }
.la-columns-3-cog .la-columns-3-cog__fx-lane-2 { opacity: 0; }
.la-columns-3-cog .la-columns-3-cog__fx-lane-3 { opacity: 0; }
.la-columns-3-cog .la-columns-3-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-1, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-1 { animation: la-columns-3-cog-lane-1 1.2s both, la-columns-3-cog-lane-1-show 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-2, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-2 { animation: la-columns-3-cog-lane-2 1.2s both, la-columns-3-cog-lane-2-show 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-3, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-3 { animation: la-columns-3-cog-lane-3 1.2s both, la-columns-3-cog-lane-3-show 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__gutter-1, .la-columns-3-cog.la-on .la-columns-3-cog__gutter-1 { animation: la-columns-3-cog-gutter-1-hide 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__gutter-2, .la-columns-3-cog.la-on .la-columns-3-cog__gutter-2 { animation: la-columns-3-cog-gutter-2-hide 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__frame, .la-columns-3-cog.la-on .la-columns-3-cog__frame { animation: la-columns-3-cog-knock 1.2s both; }
.la-columns-3-cog:hover .la-columns-3-cog__cog, .la-columns-3-cog.la-on .la-columns-3-cog__cog { animation: la-columns-3-cog-click 1.2s both; }
@keyframes la-columns-3-cog-lane-1 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  10.83% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { transform: none; animation-timing-function: linear; }
  69.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-cog-lane-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; }
}
@keyframes la-columns-3-cog-lane-2 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  24.17% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: none; animation-timing-function: linear; }
  74.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-cog-lane-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-columns-3-cog-lane-3 {
  0% { transform: translate(0px, -17px); animation-timing-function: linear; }
  37.5% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.33% { transform: none; animation-timing-function: linear; }
  79.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95%, 100% { transform: translate(0px, 17px); }
}
@keyframes la-columns-3-cog-lane-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-columns-3-cog-gutter-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  78.75%, 100% { opacity: 1; }
}
@keyframes la-columns-3-cog-gutter-2-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.33% { opacity: 0; animation-timing-function: steps(1, end); }
  83.75%, 100% { opacity: 1; }
}
@keyframes la-columns-3-cog-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  21.67% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  25.42% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  28.75% { transform: none; animation-timing-function: steps(1, end); }
  35% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  38.75% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  42.08% { transform: none; animation-timing-function: steps(1, end); }
  48.33% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  52.08% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  55.42%, 100% { transform: none; }
}
@keyframes la-columns-3-cog-click {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { transform: rotate(-45deg); animation-timing-function: linear; }
  29.17% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: rotate(-90deg); animation-timing-function: linear; }
  42.5% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.33% { transform: rotate(-135deg); animation-timing-function: linear; }
  67.5% { transform: rotate(-135deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3-cog .la-columns-3-cog__fx-lane-1, .la-columns-3-cog .la-columns-3-cog__fx-lane-2, .la-columns-3-cog .la-columns-3-cog__fx-lane-3, .la-columns-3-cog .la-columns-3-cog__gutter-1, .la-columns-3-cog .la-columns-3-cog__gutter-2, .la-columns-3-cog .la-columns-3-cog__frame, .la-columns-3-cog .la-columns-3-cog__cog { animation: none !important; } }
`

export function Columns3CogIcon({ size = 24, animate, className, ...props }: Columns3CogIconProps) {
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
      className={`la-columns-3-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-3-cog-box-${uid}`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
        <mask id={`la-columns-3-cog-room-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="18" cy="18" r="6.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-columns-3-cog__frame">
        <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6" />
        <path className="la-columns-3-cog__gutter-1" d="M9 3v18" />
        <path className="la-columns-3-cog__gutter-2" d="M15 3v7.6" />
        <g mask={`url(#la-columns-3-cog-room-${uid})`}>
          <g clipPath={`url(#la-columns-3-cog-box-${uid})`}>
            <path className="la-columns-3-cog__fx-lane-1" fill="currentColor" stroke="none" d="M3.7 3.7h4.3v16.6H3.7z" />
            <path className="la-columns-3-cog__fx-lane-2" fill="currentColor" stroke="none" d="M10 3.7h4v16.6H10z" />
            <path className="la-columns-3-cog__fx-lane-3" fill="currentColor" stroke="none" d="M16 3.7h4.3v16.6H16z" />
          </g>
        </g>
      </g>
      <g className="la-columns-3-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.229 16.852-.924-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.773 16.852.922-.383" />
        <path d="m20.773 19.148.922.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default Columns3CogIcon
