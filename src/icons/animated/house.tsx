import { type SVGProps, useId } from 'react'

export interface HouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good night: night comes down over the house until it is one dark shape, with a light on in the attic and the hall
// light shining out of the front door; the door swings shut, the lamp goes out, and then day breaks from the ground
// up and the door is opened again. The door is a solid leaf that only shows inside the doorway (shared by house-*).
const css = `
.la-house .la-house__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house .la-house__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-house .la-house__fx-lamp { opacity: 0; }
.la-house:hover .la-house__fx-door, .la-house.la-on .la-house__fx-door { animation: la-house-door 1.25s both; }
.la-house:hover .la-house__fx-night, .la-house.la-on .la-house__fx-night { animation: la-house-night 1.25s both; }
.la-house:hover .la-house__fx-lamp, .la-house.la-on .la-house__fx-lamp { animation: la-house-lamp-show 1.25s both; }
@keyframes la-house-door {
  0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: linear; }
  41.6% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  52.8% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: linear; }
  76.8% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  92.8%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.6% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.4% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  70.4% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  64.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-house .la-house__fx-door, .la-house .la-house__fx-night, .la-house .la-house__fx-lamp { animation: none !important; } }
`

export function HouseIcon({ size = 24, animate, className, ...props }: HouseIconProps) {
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
      className={`la-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-doorway-${uid}`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`la-house-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9 12h6v9H9z" />
          <rect className="la-house__fx-lamp" x="10.2" y="5.7" width="3.6" height="3.6" rx=".5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-house-lit-${uid})`}>
        <g clipPath={`url(#la-house-house-${uid})`}>
          <path className="la-house__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g clipPath={`url(#la-house-doorway-${uid})`} fill="currentColor" stroke="none">
        <path className="la-house__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
      </g>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export default HouseIcon
