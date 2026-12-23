import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LampWallUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the wall lamp flickers once, then catches: the shade glows solid and a broad beam pours out of its
// wide end, down past the arm and the wall plate; then it is switched off and the light is drawn back up into the
// shade.
const css = `
.la-lamp-wall-up .la-lamp-wall-up__fx-glow, .la-lamp-wall-up .la-lamp-wall-up__fx-beam { opacity: 0; }
.la-lamp-wall-up .la-lamp-wall-up__fx-beam { transform-box: view-box; transform-origin: 14px 13px; }
.la-lamp-wall-up:hover .la-lamp-wall-up__fx-glow, .la-lamp-wall-up.la-on .la-lamp-wall-up__fx-glow { animation: la-lamp-wall-up-glow 1.15s both; }
.la-lamp-wall-up:hover .la-lamp-wall-up__fx-beam, .la-lamp-wall-up.la-on .la-lamp-wall-up__fx-beam { animation: la-lamp-wall-up-beam 1.15s both; }
@keyframes la-lamp-wall-up-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-lamp-wall-up-beam {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  15% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  81% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  82% { opacity: 0; transform: scaleY(0); }
  100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-wall-up .la-lamp-wall-up__fx-glow, .la-lamp-wall-up .la-lamp-wall-up__fx-beam { animation: none !important; } }
`

export function LampWallUpIcon({ size = 24, animate, className, ...props }: LampWallUpIconProps) {
  const id = `la-lamp-wall-up-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lamp-wall-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" fill="#000" stroke="#000" strokeWidth={4.6} />
          <path d="M8 18h4a2 2 0 0 0 2-2v-5" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <path className="la-lamp-wall-up__fx-glow" fill="currentColor" d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z" />
      <g mask={`url(#${id}-front)`}>
        <path className="la-lamp-wall-up__fx-beam" fill="currentColor" stroke="none" d="M8.6 13.4h10.8l3.4 8.5a.7.7 0 0 1-.6 1H5.8a.7.7 0 0 1-.6-1z" />
      </g>
      <path d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z" />
      <path d="M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
      <path d="M8 18h4a2 2 0 0 0 2-2v-5" />
    </svg>
  )
}

export default LampWallUpIcon
