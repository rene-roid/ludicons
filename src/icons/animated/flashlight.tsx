import { type SVGProps } from 'react'

export interface FlashlightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the flashlight swings down to aim, a wide beam of light opens out of it and stays on for a beat,
// closes again into the lens, and the flashlight swings back up.
const css = `
.la-flashlight .la-flashlight__torch { transform-box: view-box; transform-origin: 12px 12px; }
.la-flashlight .la-flashlight__fx-beam { opacity: 0; transform-box: view-box; transform-origin: 12.9px 11.1px; }
.la-flashlight:hover .la-flashlight__torch, .la-flashlight.la-on .la-flashlight__torch { animation: la-flashlight-torch 1s both; }
.la-flashlight:hover .la-flashlight__fx-beam, .la-flashlight.la-on .la-flashlight__fx-beam { animation: la-flashlight-beam 1s both; }
@keyframes la-flashlight-torch {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 64% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-flashlight-beam {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  41%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  71% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  71.2%, 100% { opacity: 0; transform: scale(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-flashlight .la-flashlight__torch, .la-flashlight .la-flashlight__fx-beam { animation: none !important; } }
`

export function FlashlightIcon({ size = 24, animate, className, ...props }: FlashlightIconProps) {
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
      className={`la-flashlight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-flashlight__torch">
        <path d="M12 13v1" />
        <path d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z" />
        <path d="M6 6h12" />
      </g>
      <path className="la-flashlight__fx-beam" fill="currentColor" stroke="none" d="M10.7 8.9 15.9 1.7A9.9 9.9 0 0 1 22.3 8.1L15.1 13.3z" />
    </svg>
  )
}

export default FlashlightIcon
