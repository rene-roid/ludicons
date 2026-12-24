import { type SVGProps } from 'react'

export interface GermIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under the microscope: the hairs all round the germ wag to and fro as it stirs, and its nucleus divides in two and
// comes together again.
const css = `
.la-germ .la-germ__hair-1 { transform-box: view-box; transform-origin: 11.925px 3.848px; }
.la-germ .la-germ__hair-2 { transform-box: view-box; transform-origin: 15px 18.528px; }
.la-germ .la-germ__hair-3 { transform-box: view-box; transform-origin: 18px 3.804px; }
.la-germ .la-germ__hair-4 { transform-box: view-box; transform-origin: 4.746px 17.627px; }
.la-germ .la-germ__hair-5 { transform-box: view-box; transform-origin: 19.526px 13.87px; }
.la-germ .la-germ__hair-6 { transform-box: view-box; transform-origin: 20.196px 6px; }
.la-germ .la-germ__hair-7 { transform-box: view-box; transform-origin: 5px 12px; }
.la-germ .la-germ__hair-8 { transform-box: view-box; transform-origin: 9px 20px; }
.la-germ .la-germ__fx-twin { opacity: 0; }
.la-germ:hover .la-germ__hair-1, .la-germ.la-on .la-germ__hair-1, .la-germ:hover .la-germ__hair-3, .la-germ.la-on .la-germ__hair-3, .la-germ:hover .la-germ__hair-5, .la-germ.la-on .la-germ__hair-5, .la-germ:hover .la-germ__hair-7, .la-germ.la-on .la-germ__hair-7 { animation: la-germ-hair-1 1s both; }
.la-germ:hover .la-germ__hair-2, .la-germ.la-on .la-germ__hair-2, .la-germ:hover .la-germ__hair-4, .la-germ.la-on .la-germ__hair-4, .la-germ:hover .la-germ__hair-6, .la-germ.la-on .la-germ__hair-6, .la-germ:hover .la-germ__hair-8, .la-germ.la-on .la-germ__hair-8 { animation: la-germ-hair-2 1s both; }
.la-germ:hover .la-germ__fx-twin, .la-germ.la-on .la-germ__fx-twin { animation: la-germ-twin 1s both; }
@keyframes la-germ-hair-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.75% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.25% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.75% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-germ-hair-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.75% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.25% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.75% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-germ-twin {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  37%, 63% { opacity: 1; transform: translate(-5.6px, 2.6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-germ .la-germ__hair-1, .la-germ .la-germ__hair-3, .la-germ .la-germ__hair-5, .la-germ .la-germ__hair-7, .la-germ .la-germ__hair-2, .la-germ .la-germ__hair-4, .la-germ .la-germ__hair-6, .la-germ .la-germ__hair-8, .la-germ .la-germ__fx-twin { animation: none !important; } }
`

export function GermIcon({ size = 24, animate, className, ...props }: GermIconProps) {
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
      className={`la-germ${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-germ__hair-1" d="m11 2 .925 1.848" />
      <path className="la-germ__hair-2" d="m16 21-1-2.472" />
      <path className="la-germ__hair-3" d="m19 2-1 1.804" />
      <path className="la-germ__hair-4" d="m2 19 2.746-1.373" />
      <path className="la-germ__hair-5" d="m22 16-2.474-2.13" />
      <path className="la-germ__hair-6" d="m22 5-1.804 1" />
      <path className="la-germ__hair-7" d="m3 10 2 2" />
      <path className="la-germ__hair-8" d="M9 20v2" />
      <path d="M13 15h.01" />
      <path d="M9 16h.01" />
      <path d="M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035" />
      <circle cx="15" cy="9" r="2" />
      <circle className="la-germ__fx-twin" cx="15" cy="9" r="2" />
    </svg>
  )
}

export default GermIcon
