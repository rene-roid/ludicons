import { type SVGProps, useId } from 'react'

export interface BuildingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Night falls: the dark comes down over the tower, and one by one the lamps go on behind its windows, here and
// there, until almost everybody is home and only one window stays dark; then the sun comes up from the ground and
// it is day again.
const css = `
.la-building .la-building__fx-night { opacity: 0; }
.la-building:hover .la-building__fx-night, .la-building.la-on .la-building__fx-night { animation: la-building-night 1.25s both; }
.la-building:hover .la-building__lamp-a, .la-building.la-on .la-building__lamp-a { animation: la-building-lamp-a 1.25s both; }
.la-building:hover .la-building__lamp-b, .la-building.la-on .la-building__lamp-b { animation: la-building-lamp-b 1.25s both; }
.la-building:hover .la-building__lamp-c, .la-building.la-on .la-building__lamp-c { animation: la-building-lamp-c 1.25s both; }
.la-building:hover .la-building__lamp-d, .la-building.la-on .la-building__lamp-d { animation: la-building-lamp-d 1.25s both; }
.la-building:hover .la-building__lamp-e, .la-building.la-on .la-building__lamp-e { animation: la-building-lamp-e 1.25s both; }
.la-building:hover .la-building__lamp-f, .la-building.la-on .la-building__lamp-f { animation: la-building-lamp-f 1.25s both; }
.la-building:hover .la-building__lamp-g, .la-building.la-on .la-building__lamp-g { animation: la-building-lamp-g 1.25s both; }
.la-building:hover .la-building__lamp-h, .la-building.la-on .la-building__lamp-h { animation: la-building-lamp-h 1.25s both; }
.la-building:hover .la-building__day-low, .la-building.la-on .la-building__day-low { animation: la-building-day-low 1.25s both; }
.la-building:hover .la-building__day-mid, .la-building.la-on .la-building__day-mid { animation: la-building-day-mid 1.25s both; }
.la-building:hover .la-building__day-high, .la-building.la-on .la-building__day-high { animation: la-building-day-high 1.25s both; }
@keyframes la-building-night {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2%, 76.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  94.4% { opacity: 1; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  94.8%, 100% { opacity: 0; transform: none; }
}
@keyframes la-building-lamp-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.48%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.96%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.44%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.92%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-f {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.4%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-g {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.88%, 100% { opacity: 1; }
}
@keyframes la-building-lamp-h {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.36%, 100% { opacity: 1; }
}
@keyframes la-building-day-low {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  85.2%, 100% { opacity: 1; }
}
@keyframes la-building-day-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.8% { opacity: 0; animation-timing-function: steps(1, end); }
  87.84%, 100% { opacity: 1; }
}
@keyframes la-building-day-high {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.6% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-building .la-building__fx-night, .la-building .la-building__lamp-a, .la-building .la-building__lamp-b, .la-building .la-building__lamp-c, .la-building .la-building__lamp-d, .la-building .la-building__lamp-e, .la-building .la-building__lamp-f, .la-building .la-building__lamp-g, .la-building .la-building__lamp-h, .la-building .la-building__day-low, .la-building .la-building__day-mid, .la-building .la-building__day-high { animation: none !important; } }
`

export function BuildingIcon({ size = 24, animate, className, ...props }: BuildingIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallsId = `la-building-walls-${uid}`
  const windowsId = `la-building-windows-${uid}`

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
      className={`la-building${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={wallsId}>
          <path d="M4.5 2.5h15v19H15V19a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2.5H4.5z" />
        </clipPath>
        <mask id={windowsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000" strokeWidth="2.4" strokeLinecap="square">
            <path className="la-building__lamp-a" d="M8 14h.01" />
            <path className="la-building__lamp-b" d="M16 14h.01" />
            <path className="la-building__lamp-c" d="M12 10h.01" />
            <path className="la-building__lamp-d" d="M8 6h.01" />
            <path className="la-building__lamp-e" d="M16 10h.01" />
            <path className="la-building__lamp-f" d="M12 14h.01" />
            <path className="la-building__lamp-g" d="M8 10h.01" />
            <path className="la-building__lamp-h" d="M16 6h.01" />
          </g>
        </mask>
      </defs>
      <g className="la-building__day-low">
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
      </g>
      <g className="la-building__day-mid">
        <path d="M8 10h.01" />
        <path d="M12 10h.01" />
        <path d="M16 10h.01" />
      </g>
      <g className="la-building__day-high">
        <path d="M8 6h.01" />
        <path d="M12 6h.01" />
        <path d="M16 6h.01" />
      </g>
      <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <g mask={`url(#${windowsId})`}>
        <g clipPath={`url(#${wallsId})`}>
          <path className="la-building__fx-night" fill="currentColor" stroke="none" d="M4 2h16v20H4z" />
        </g>
      </g>
    </svg>
  )
}

export default BuildingIcon
