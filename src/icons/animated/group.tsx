import { useId, type SVGProps } from 'react'

export interface GroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grouped: the brackets let go and the two shapes come loose and tumble apart; a cursor drags a selection over them, each one
// turns solid as it is caught, and on release the brackets snap shut and pull the two back together as one.
const css = `
.la-group { overflow: visible; }
.la-group .la-group__a, .la-group .la-group__b { transform-box: fill-box; transform-origin: center; }
.la-group .la-group__fx-marquee, .la-group .la-group__fx-cursor, .la-group .la-group__fx-solid-a, .la-group .la-group__fx-solid-b { opacity: 0; }
.la-group .la-group__fx-cursor { transform-box: view-box; transform-origin: 0 0; }
.la-group:hover .la-group__corners, .la-group.la-on .la-group__corners { animation: la-group-corners 1.25s both; }
.la-group:hover .la-group__tl, .la-group.la-on .la-group__tl { animation: la-group-tl 1.25s both; }
.la-group:hover .la-group__tr, .la-group.la-on .la-group__tr { animation: la-group-tr 1.25s both; }
.la-group:hover .la-group__br, .la-group.la-on .la-group__br { animation: la-group-br 1.25s both; }
.la-group:hover .la-group__bl, .la-group.la-on .la-group__bl { animation: la-group-bl 1.25s both; }
.la-group:hover .la-group__a, .la-group.la-on .la-group__a { animation: la-group-a 1.25s both; }
.la-group:hover .la-group__b, .la-group.la-on .la-group__b { animation: la-group-b 1.25s both; }
.la-group:hover .la-group__fx-solid-a, .la-group.la-on .la-group__fx-solid-a { animation: la-group-fx-solid-a 1.25s both; }
.la-group:hover .la-group__fx-solid-b, .la-group.la-on .la-group__fx-solid-b { animation: la-group-fx-solid-b 1.25s both; }
.la-group:hover .la-group__fx-marquee, .la-group.la-on .la-group__fx-marquee { animation: la-group-fx-marquee 1.25s both; }
.la-group:hover .la-group__fx-cursor, .la-group.la-on .la-group__fx-cursor { animation: la-group-fx-cursor 1.25s both; }
@keyframes la-group-corners {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-group-tl {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.8% { transform: translate(-1.5px, -1.5px); animation-timing-function: steps(1, end); }
  54.4% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6% { transform: translate(1.3px, 1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-tr {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.8% { transform: translate(1.5px, -1.5px); animation-timing-function: steps(1, end); }
  54.4% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6% { transform: translate(-1.3px, 1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-br {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.8% { transform: translate(1.5px, 1.5px); animation-timing-function: steps(1, end); }
  54.4% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6% { transform: translate(-1.3px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-bl {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.8% { transform: translate(-1.5px, 1.5px); animation-timing-function: steps(1, end); }
  54.4% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6% { transform: translate(1.3px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-a {
  0% { transform: none; animation-timing-function: linear; }
  6.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(3.4px, -1.5px) rotate(10deg); animation-timing-function: linear; }
  55.2% { transform: translate(3.4px, -1.5px) rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-b {
  0% { transform: none; animation-timing-function: linear; }
  6.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(-3.4px, 1.5px) rotate(10deg); animation-timing-function: linear; }
  55.2% { transform: translate(-3.4px, 1.5px) rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-group-fx-solid-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-group-fx-solid-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-group-fx-marquee {
  0% { opacity: 0; width: 2px; height: 2px; animation-timing-function: steps(1, end); }
  25.6% { opacity: 1; width: 2px; height: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.2% { opacity: 1; width: 18px; height: 18px; animation-timing-function: steps(1, end); }
  54.4% { opacity: 0; width: 18px; height: 18px; }
  100% { opacity: 0; width: 18px; height: 18px; }
}
@keyframes la-group-fx-cursor {
  0% { opacity: 0; transform: translate(-1px, -1px); animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { opacity: 1; transform: translate(5px, 5px); animation-timing-function: linear; }
  25.6% { opacity: 1; transform: translate(5px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.2% { opacity: 1; transform: translate(21px, 21px); animation-timing-function: linear; }
  57.6% { opacity: 1; transform: translate(21px, 21px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.2% { opacity: 1; transform: translate(27px, 27px) scale(.6); animation-timing-function: steps(1, end); }
  68% { opacity: 0; transform: translate(27px, 27px) scale(.6); }
  100% { opacity: 0; transform: translate(27px, 27px) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-group .la-group__corners, .la-group .la-group__tl, .la-group .la-group__tr, .la-group .la-group__br, .la-group .la-group__bl, .la-group .la-group__a, .la-group .la-group__b, .la-group .la-group__fx-solid-a, .la-group .la-group__fx-solid-b, .la-group .la-group__fx-marquee, .la-group .la-group__fx-cursor { animation: none !important; } }
`

export function GroupIcon({ size = 24, animate, className, ...props }: GroupIconProps) {
  const uid = `la-group-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-halo`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path className="la-group__fx-cursor" fill="#000" stroke="#000" strokeWidth={4} d="M0 0 2.8 8.2 4.6 4.6 8.2 2.8z" />
        </mask>
      </defs>
      <g className="la-group__corners">
        <path className="la-group__tl" d="M3 7V5c0-1.1.9-2 2-2h2" />
        <path className="la-group__tr" d="M17 3h2c1.1 0 2 .9 2 2v2" />
        <path className="la-group__br" d="M21 17v2c0 1.1-.9 2-2 2h-2" />
        <path className="la-group__bl" d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
      </g>
      <g mask={`url(#${uid}-halo)`}>
      <g className="la-group__a">
        <rect width="7" height="5" x="7" y="7" rx="1" />
        <rect className="la-group__fx-solid-a" width="7" height="5" x="7" y="7" rx="1" fill="currentColor" />
      </g>
      <g className="la-group__b">
        <rect width="7" height="5" x="10" y="12" rx="1" />
        <rect className="la-group__fx-solid-b" width="7" height="5" x="10" y="12" rx="1" fill="currentColor" />
      </g>
      </g>
      <rect className="la-group__fx-marquee" x="3" y="3" width="18" height="18" rx="1" strokeWidth={1.3} strokeDasharray="2 2.2" />
      <path className="la-group__fx-cursor" fill="currentColor" strokeWidth={1.2} d="M0 0 2.8 8.2 4.6 4.6 8.2 2.8z" />
    </svg>
  )
}

export default GroupIcon
