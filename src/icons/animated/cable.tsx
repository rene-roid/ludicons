import { type SVGProps, useId } from 'react'

export interface CableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power goes through: the upper plug fills up, sends one surge down the cable and round its loops and empties behind
// it, and the lower plug fills up as it arrives, holds the charge and empties again.
const css = `
.la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b, .la-cable .la-cable__fx-surge { opacity: 0; }
.la-cable .la-cable__hole-a { transform-box: view-box; transform-origin: 5px 7.5px; }
.la-cable .la-cable__hole-b { transform-box: view-box; transform-origin: 19px 16.5px; }
.la-cable:hover .la-cable__fx-a, .la-cable.la-on .la-cable__fx-a { animation: la-cable-fx-a 1.1s both; }
.la-cable:hover .la-cable__hole-a, .la-cable.la-on .la-cable__hole-a { animation: la-cable-hole-a 1.1s both; }
.la-cable:hover .la-cable__fx-surge, .la-cable.la-on .la-cable__fx-surge { animation: la-cable-fx-surge 1.1s both; }
.la-cable:hover .la-cable__fx-b, .la-cable.la-on .la-cable__fx-b { animation: la-cable-fx-b 1.1s both; }
.la-cable:hover .la-cable__hole-b, .la-cable.la-on .la-cable__hole-b { animation: la-cable-hole-b 1.1s both; }
@keyframes la-cable-fx-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  42.73%, 100% { opacity: 0; }
}
@keyframes la-cable-hole-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 21.82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.82%, 100% { transform: none; }
}
@keyframes la-cable-fx-surge {
  0% { opacity: 0; stroke-width: 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  15.45% { opacity: 1; stroke-width: 2; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  28.18% { opacity: 1; stroke-width: 4; stroke-dashoffset: -.67; animation-timing-function: linear; }
  50.91% { opacity: 1; stroke-width: 4; stroke-dashoffset: .01; animation-timing-function: cubic-bezier(.3, .3, .6, 1); }
  62.73% { opacity: 1; stroke-width: 2; stroke-dashoffset: .33; animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; stroke-width: 2; stroke-dashoffset: .33; }
}
@keyframes la-cable-fx-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.91% { opacity: 1; animation-timing-function: steps(1, end); }
  95.45%, 100% { opacity: 0; }
}
@keyframes la-cable-hole-b {
  0%, 50.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.45%, 72.73% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cable .la-cable__fx-a, .la-cable .la-cable__hole-a, .la-cable .la-cable__fx-surge, .la-cable .la-cable__fx-b, .la-cable .la-cable__hole-b { animation: none !important; } }
`

export function CableIcon({ size = 24, animate, className, ...props }: CableIconProps) {
  const id = `la-cable-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-empty-a`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cable__hole-a" fill="#000" stroke="none" d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
        </mask>
        <mask id={`${id}-empty-b`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cable__hole-b" fill="#000" stroke="none" d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
        </mask>
      </defs>
      <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      <path d="M17 21v-2" />
      <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path d="M21 21v-2" />
      <path d="M3 5V3" />
      <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path d="M7 5V3" />
      <path className="la-cable__fx-surge" pathLength={1} strokeDasharray=".32 2" d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <g mask={`url(#${id}-empty-a)`}>
        <path className="la-cable__fx-a" fill="currentColor" stroke="none" d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      </g>
      <g mask={`url(#${id}-empty-b)`}>
        <path className="la-cable__fx-b" fill="currentColor" stroke="none" d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      </g>
    </svg>
  )
}

export default CableIcon
