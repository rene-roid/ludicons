import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FlashlightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something in the dark: the flashlight swings down into the corner and clicks on, its solid beam fans out, and a
// pair of eyes caught in the light opens and blinks at you before it is switched off again.
const css = `
.la-flashlight .la-flashlight__torch { transform-box: view-box; transform-origin: 12px 12px; }
.la-flashlight .la-flashlight__fx-beam { opacity: 0; }
.la-flashlight .la-flashlight__eye { transform-box: fill-box; transform-origin: center; }
.la-flashlight:hover .la-flashlight__torch, .la-flashlight.la-on .la-flashlight__torch { animation: la-flashlight-torch 1.3s both; }
.la-flashlight:hover .la-flashlight__fx-beam, .la-flashlight.la-on .la-flashlight__fx-beam { animation: la-flashlight-beam 1.3s both; }
.la-flashlight:hover .la-flashlight__eye, .la-flashlight.la-on .la-flashlight__eye { animation: la-flashlight-eye 1.3s both; }
@keyframes la-flashlight-torch {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2; animation-timing-function: linear; }
  76% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-flashlight-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  74% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-flashlight-eye {
  0%, 33% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  51% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: scaleY(.12); animation-timing-function: linear; }
  57% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flashlight .la-flashlight__torch, .la-flashlight .la-flashlight__fx-beam, .la-flashlight .la-flashlight__eye { animation: none !important; } }
`

export function FlashlightIcon({ size = 24, animate, className, ...props }: FlashlightIconProps) {
  const id = `la-flashlight-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      <defs>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-flashlight__eyes" fill="#000" stroke="none">
            <ellipse className="la-flashlight__eye" cx="15.5" cy="6.6" rx="1.5" ry="2.1" />
            <ellipse className="la-flashlight__eye" cx="19.9" cy="6.6" rx="1.5" ry="2.1" />
          </g>
        </mask>
      </defs>
      <g className="la-flashlight__torch">
        <path d="M12 13v1" />
        <path d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z" />
        <path d="M6 6h12" />
      </g>
      <path className="la-flashlight__fx-beam" fill="currentColor" mask={`url(#${id}-eyes)`} d="M10.7 8.9 12.3 2H22V11.7L15.1 13.3z" />
    </svg>
  )
}

export default FlashlightIcon
