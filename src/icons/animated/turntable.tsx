import { type SVGProps, useId } from 'react'

export interface TurntableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plays a record: a black LP is put down on the platter, the arm swings over and drops its needle on it, and as it
// spins, light running round the vinyl, the deck thumps and notes jump out of it; then the arm goes home.
const css = `
.la-turntable { overflow: visible; }
.la-turntable .la-turntable__arm { transform-box: view-box; transform-origin: 18px 8px; }
.la-turntable .la-turntable__fx-lp { transform-box: view-box; transform-origin: 10px 12px; }
.la-turntable .la-turntable__fx-lp { opacity: 0; }
.la-turntable .la-turntable__shine { transform-box: view-box; transform-origin: 10px 12px; }
.la-turntable .la-turntable__fx-note-a { opacity: 0; transform-box: view-box; transform-origin: 6px -2px; }
.la-turntable .la-turntable__fx-note-b { opacity: 0; transform-box: view-box; transform-origin: 16.5px -2px; }
.la-turntable:hover .la-turntable__deck, .la-turntable.la-on .la-turntable__deck { animation: la-turntable-thump 1.25s both; }
.la-turntable:hover .la-turntable__platter, .la-turntable.la-on .la-turntable__platter { animation: la-turntable-platter-hide 1.25s both; }
.la-turntable:hover .la-turntable__arm, .la-turntable.la-on .la-turntable__arm { animation: la-turntable-needle 1.25s both; }
.la-turntable:hover .la-turntable__fx-lp, .la-turntable.la-on .la-turntable__fx-lp { animation: la-turntable-lp 1.25s both; }
.la-turntable:hover .la-turntable__shine, .la-turntable.la-on .la-turntable__shine { animation: la-turntable-spin 1.25s both; }
.la-turntable:hover .la-turntable__fx-note-a, .la-turntable.la-on .la-turntable__fx-note-a { animation: la-turntable-note-a 1.25s both; }
.la-turntable:hover .la-turntable__fx-note-b, .la-turntable.la-on .la-turntable__fx-note-b { animation: la-turntable-note-b 1.25s both; }
@keyframes la-turntable-thump {
  0% { transform: none; animation-timing-function: linear; }
  13.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.8% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: none; animation-timing-function: linear; }
  34.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: none; animation-timing-function: linear; }
  54.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-turntable-platter-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.52% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-turntable-needle {
  0% { transform: none; animation-timing-function: linear; }
  14.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.4% { transform: rotate(24deg); animation-timing-function: linear; }
  76% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-turntable-lp {
  0% { opacity: 0; transform: scale(1.45); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scale(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  81.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4% { opacity: 1; transform: scale(0.62); animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; transform: scale(0.62); }
}
@keyframes la-turntable-spin {
  0% { transform: none; animation-timing-function: linear; }
  26.4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, .9); }
  81.6% { transform: rotate(560deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4% { transform: rotate(600deg); animation-timing-function: steps(1, end); }
  91.2%, 100% { transform: none; }
}
@keyframes la-turntable-note-a {
  0% { opacity: 0; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  54.4% { opacity: 1; transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.2% { opacity: 1; transform: translate(1.5px, -4.5px) scale(0.3); animation-timing-function: steps(1, end); }
  67.28%, 100% { opacity: 0; transform: translate(1.5px, -4.5px) scale(0.3); }
}
@keyframes la-turntable-note-b {
  0% { opacity: 0; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  53.6% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.4% { opacity: 1; transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: translate(1.5px, -4.5px) scale(0.3); animation-timing-function: steps(1, end); }
  87.28%, 100% { opacity: 0; transform: translate(1.5px, -4.5px) scale(0.3); }
}
@media (prefers-reduced-motion: reduce) { .la-turntable .la-turntable__deck, .la-turntable .la-turntable__platter, .la-turntable .la-turntable__arm, .la-turntable .la-turntable__fx-lp, .la-turntable .la-turntable__shine, .la-turntable .la-turntable__fx-note-a, .la-turntable .la-turntable__fx-note-b { animation: none !important; } }
`

export function TurntableIcon({ size = 24, animate, className, ...props }: TurntableIconProps) {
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
      className={`la-turntable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-turntable-vinyl-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle cx="10" cy="12" r="2.3" fill="#000" stroke="none" />
          <path className="la-turntable__shine" stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M8.37 7.91A4.4 4.4 0 0 1 11.63 7.91M11.63 16.09A4.4 4.4 0 0 1 8.37 16.09" />
          <path className="la-turntable__arm" stroke="#000" strokeWidth={4} d="M18 8v4a8 8 0 0 1-1.07 4" />
        </mask>
        <clipPath id={`la-turntable-air-${uid}`}>
          <path d="M-6-14h36v16.4h-36z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-turntable-air-${uid})`}>
        <g className="la-turntable__fx-note-a">
          <path className="la-turntable__fx-note-a-head" fill="currentColor" stroke="none" d="M3.2 .4a1.9 1.6 0 1 0 3.8 0 1.9 1.6 0 1 0-3.8 0z" />
          <path className="la-turntable__fx-note-a-stem" strokeWidth={1.6} d="M6.2 .2V-5.4q.4 1.9 2.6 2.4" />
        </g>
        <g className="la-turntable__fx-note-b">
          <path className="la-turntable__fx-note-b-heads" fill="currentColor" stroke="none" d="M11.6 .4a1.9 1.6 0 1 0 3.8 0 1.9 1.6 0 1 0-3.8 0zM17.2-.2a1.9 1.6 0 1 0 3.8 0 1.9 1.6 0 1 0-3.8 0z" />
          <path className="la-turntable__fx-note-b-stem" strokeWidth={1.6} d="M14.6 .2V-4.8L20.2-5.6V-.4" />
        </g>
      </g>
      <g className="la-turntable__deck">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <circle className="la-turntable__platter" cx="10" cy="12" r="4" />
        <g mask={`url(#la-turntable-vinyl-${uid})`}>
          <circle className="la-turntable__fx-lp" cx="10" cy="12" r="6" fill="currentColor" stroke="none" />
        </g>
        <path d="M10 12.01h.01" />
        <path className="la-turntable__arm" d="M18 8v4a8 8 0 0 1-1.07 4" />
      </g>
    </svg>
  )
}

export default TurntableIcon
