import { useId, type SVGProps } from 'react'

export interface HardDriveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Writing: the disk fills up block by block, the drive turning solid from left to right, with a light blinking at
// every block that lands; then it is wiped clean the same way.
const css = `
.la-hard-drive .la-hard-drive__fx-full, .la-hard-drive .la-hard-drive__fx-level, .la-hard-drive .la-hard-drive__fx-led-1, .la-hard-drive .la-hard-drive__fx-led-2 { opacity: 0; }
.la-hard-drive .la-hard-drive__fx-level { transform-box: fill-box; transform-origin: 0 50%; }
.la-hard-drive:hover .la-hard-drive__leds, .la-hard-drive.la-on .la-hard-drive__leds { animation: la-hard-drive-run-leds 1.2s both; }
.la-hard-drive:hover .la-hard-drive__fx-full, .la-hard-drive.la-on .la-hard-drive__fx-full { animation: la-hard-drive-full 1.2s both; }
.la-hard-drive:hover .la-hard-drive__fx-level, .la-hard-drive.la-on .la-hard-drive__fx-level { animation: la-hard-drive-level 1.2s both; }
.la-hard-drive:hover .la-hard-drive__fx-led-1, .la-hard-drive.la-on .la-hard-drive__fx-led-1 { animation: la-hard-drive-led-1 1.2s both; }
.la-hard-drive:hover .la-hard-drive__fx-led-2, .la-hard-drive.la-on .la-hard-drive__fx-led-2 { animation: la-hard-drive-led-2 1.2s both; }
@keyframes la-hard-drive-run-leds {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  8% { opacity:0; animation-timing-function: steps(1, end); }
  78%, 100% { opacity:1; }
}
@keyframes la-hard-drive-full {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  5% { opacity:1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity:0; }
}
@keyframes la-hard-drive-level {
  0% { transform:scaleX(.05); animation-timing-function: steps(1, end); }
  5% { transform:scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 22% { transform:scaleX(.52); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 38% { transform:scaleX(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform:scaleX(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 78% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform:translate(22px); }
}
@keyframes la-hard-drive-led-1 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  22% { opacity:0; animation-timing-function: steps(1, end); }
  29% { opacity:1; animation-timing-function: steps(1, end); }
  38% { opacity:0; animation-timing-function: steps(1, end); }
  45% { opacity:1; animation-timing-function: steps(1, end); }
  54% { opacity:0; animation-timing-function: steps(1, end); }
  61% { opacity:1; animation-timing-function: steps(1, end); }
  76%, 100% { opacity:0; animation-timing-function: steps(1, end); }
}
@keyframes la-hard-drive-led-2 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  16% { opacity:0; animation-timing-function: steps(1, end); }
  22% { opacity:1; animation-timing-function: steps(1, end); }
  32% { opacity:0; animation-timing-function: steps(1, end); }
  38% { opacity:1; animation-timing-function: steps(1, end); }
  48% { opacity:0; animation-timing-function: steps(1, end); }
  54% { opacity:1; animation-timing-function: steps(1, end); }
  64% { opacity:0; animation-timing-function: steps(1, end); }
  70% { opacity:1; animation-timing-function: steps(1, end); }
  76%, 100% { opacity:0; animation-timing-function: steps(1, end); }
}
@media (prefers-reduced-motion: reduce) { .la-hard-drive .la-hard-drive__leds, .la-hard-drive .la-hard-drive__fx-full, .la-hard-drive .la-hard-drive__fx-level, .la-hard-drive .la-hard-drive__fx-led-1, .la-hard-drive .la-hard-drive__fx-led-2 { animation: none !important; } }
`

export function HardDriveIcon({ size = 24, animate, className, ...props }: HardDriveIconProps) {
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
      className={`la-hard-drive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-level`}>
          <rect className="la-hard-drive__fx-level" x="1" y="11" width="22" height="10" />
        </clipPath>
        <mask id={`${uid}-leds`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-hard-drive__fx-led-1" cx="6" cy="16" r="1.4" fill="#000" stroke="none" />
          <circle className="la-hard-drive__fx-led-2" cx="10" cy="16" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-hard-drive__leds">
        <path d="M10 16h.01" />
        <path d="M6 16h.01" />
      </g>
      <path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      <path d="M21.946 12.013H2.054" />
      {/* the used space, with the two lights cut out of it */}
      <g clipPath={`url(#${uid}-level)`}>
        <path className="la-hard-drive__fx-full" fill="currentColor" stroke="none" mask={`url(#${uid}-leds)`} d="M2 12h20v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default HardDriveIcon
