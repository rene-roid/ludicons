import { type SVGProps, useId } from 'react'

export interface RadiationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Radiating: energy leaves the core and washes out through the three blades, once in a quick wave and once filling them, then runs off
// over their rims.
const css = `
.la-radiation .la-radiation__fx-glow { opacity: 0; }
.la-radiation .la-radiation__wave, .la-radiation .la-radiation__wake, .la-radiation .la-radiation__flood, .la-radiation .la-radiation__spent { transform-box: view-box; transform-origin: 12px 12px; }
.la-radiation:hover .la-radiation__core, .la-radiation.la-on .la-radiation__core { animation: la-radiation-core 1.05s both; }
.la-radiation:hover .la-radiation__fx-glow, .la-radiation.la-on .la-radiation__fx-glow { animation: la-radiation-fx-glow 1.05s both; }
.la-radiation:hover .la-radiation__wave, .la-radiation.la-on .la-radiation__wave { animation: la-radiation-wave 1.05s both; }
.la-radiation:hover .la-radiation__wake, .la-radiation.la-on .la-radiation__wake { animation: la-radiation-wake 1.05s both; }
.la-radiation:hover .la-radiation__flood, .la-radiation.la-on .la-radiation__flood { animation: la-radiation-flood 1.05s both; }
.la-radiation:hover .la-radiation__spent, .la-radiation.la-on .la-radiation__spent { animation: la-radiation-spent 1.05s both; }
@keyframes la-radiation-core {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  8.57% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71% { stroke-width: 2; animation-timing-function: steps(1, end); }
  31.43% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40.95% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.86%, 100% { stroke-width: 2; }
}
@keyframes la-radiation-fx-glow {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; }
}
@keyframes la-radiation-wave {
  0% { transform: scale(.2); animation-timing-function: steps(1, end); }
  0.1% { transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36.19%, 100% { transform: none; }
}
@keyframes la-radiation-wake {
  0% { transform: scale(.2); animation-timing-function: steps(1, end); }
  13.33% { transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  49.52%, 100% { transform: none; }
}
@keyframes la-radiation-flood {
  0% { transform: scale(.2); animation-timing-function: steps(1, end); }
  32.38% { transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  64.76%, 100% { transform: none; }
}
@keyframes la-radiation-spent {
  0% { transform: scale(.2); animation-timing-function: steps(1, end); }
  61.9% { transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  96.19%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-radiation .la-radiation__core, .la-radiation .la-radiation__fx-glow, .la-radiation .la-radiation__wave, .la-radiation .la-radiation__wake, .la-radiation .la-radiation__flood, .la-radiation .la-radiation__spent { animation: none !important; } }
`

export function RadiationIcon({ size = 24, animate, className, ...props }: RadiationIconProps) {
  const id = `la-radiation-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-radiation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-reach`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g stroke="none">
            <circle className="la-radiation__wave" cx="12" cy="12" r="12.5" fill="#fff" />
            <circle className="la-radiation__wake" cx="12" cy="12" r="12.5" fill="#000" />
            <circle className="la-radiation__flood" cx="12" cy="12" r="12.5" fill="#fff" />
            <circle className="la-radiation__spent" cx="12" cy="12" r="12.5" fill="#000" />
          </g>
        </mask>
      </defs>
      <path className="la-radiation__core" d="M12 12h.01" />
      <path d="M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416z" />
      <path d="M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z" />
      <path d="M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z" />
      <g mask={`url(#${id}-reach)`}>
        <path className="la-radiation__fx-glow" fill="currentColor" stroke="none" d="M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416zM16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12zM8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z" />
      </g>
    </svg>
  )
}

export default RadiationIcon
