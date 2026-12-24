import { type SVGProps, useId } from 'react'

export interface MouthIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speaking: the lips part and open on a row of teeth, close half way, open a little wider and close again, all in
// one smooth movement. The throat behind them opens from the line between the lips.
const css = `
.la-mouth .la-mouth__lips, .la-mouth .la-mouth__fx-throat { transform-box: view-box; transform-origin: 12px 12.4px; }
.la-mouth .la-mouth__fx-throat { opacity: 0; }
.la-mouth:hover .la-mouth__lips, .la-mouth.la-on .la-mouth__lips { animation: la-mouth-lips 0.98s both; }
.la-mouth:hover .la-mouth__fx-throat, .la-mouth.la-on .la-mouth__fx-throat { animation: la-mouth-throat 0.98s both; }
@keyframes la-mouth-lips {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.41% { transform: scaleY(1.272); stroke-width: 1.75px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.82% { transform: scaleY(1.096); stroke-width: 1.91px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.22% { transform: scaleY(1.32); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.35% { transform: scaleY(1.32); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mouth-throat {
  0% { opacity: 0; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: scaleY(.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.41% { opacity: 1; transform: scaleY(0.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.82% { opacity: 1; transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.22% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.35% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { opacity: 1; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  96.02%, 100% { opacity: 0; transform: scaleY(.02); }
}
@media (prefers-reduced-motion: reduce) { .la-mouth .la-mouth__lips, .la-mouth .la-mouth__fx-throat { animation: none !important; } }
`

export function MouthIcon({ size = 24, animate, className, ...props }: MouthIconProps) {
  const id = `la-mouth-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouth${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-teeth`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mouth__fx-throat" fill="#000" stroke="none" d="M6.6 10.6C10 11.2 14 11.2 17.4 10.6C15.8 8.9 14 8.3 12 8.3S8.2 8.9 6.6 10.6z" />
        </mask>
      </defs>
      <path d="M2 12a50.5 50.5 0 0 0 20 0 1 1 0 0 0-1-1" />
      <g mask={`url(#${id}-teeth)`}>
        <path className="la-mouth__fx-throat" fill="currentColor" stroke="none" d="M2 12C6 9 9 8 12 8S18 9 22 12C18.5 15.6 15 17.4 12 17.4S5.5 15.6 2 12z" />
      </g>
      <path className="la-mouth__lips" d="M2.457 11.159a1 1 0 0 0-.307 1.369 11.59 11.59 0 0 0 19.7 0 1 1 0 0 0-.308-1.368c-2.426-1.568-3.65-2.284-5.479-3.644a2.6 2.6 0 0 0-3.373.208 1 1 0 0 1-1.38 0 2.62 2.62 0 0 0-3.373-.208c-1.83 1.36-3.053 2.076-5.48 3.643" />
    </svg>
  )
}

export default MouthIcon
