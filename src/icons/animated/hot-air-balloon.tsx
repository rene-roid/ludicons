import type { SVGProps } from 'react'

export interface HotAirBalloonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Burner on: the cooling envelope sags over the basket, then a flame roars up out of the basket and the hot air fills it
// out, taut and wide; the flame dies and the balloon eases back to shape.
const css = `
.la-hot-air-balloon__envelope, .la-hot-air-balloon__fx-flame { transform-box: view-box; transform-origin: 12px 18px; }
.la-hot-air-balloon__fx-flame { opacity: 0; }
.la-hot-air-balloon:hover .la-hot-air-balloon__envelope, .la-hot-air-balloon.la-on .la-hot-air-balloon__envelope { animation: la-hot-air-balloon-fill 1.2s both; }
.la-hot-air-balloon:hover .la-hot-air-balloon__fx-flame, .la-hot-air-balloon.la-on .la-hot-air-balloon__fx-flame { animation: la-hot-air-balloon-flame 1.2s both; }
@keyframes la-hot-air-balloon-fill {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  28%, 32% { transform: scale(.94, .8); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60%, 68% { transform: scale(1.12, 1.03); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-hot-air-balloon-flame {
  0%, 28% { opacity: 0; transform: scale(.5, .2); }
  28.1% { opacity: 1; transform: scale(.5, .2); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  45% { opacity: 1; transform: scale(.9, .75); animation-timing-function: ease-in-out; }
  52% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  58% { opacity: 1; transform: scale(.95, .85); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  70% { opacity: 1; transform: scale(.4, .1); }
  70.1%, 100% { opacity: 0; transform: scale(.4, .1); }
}
@media (prefers-reduced-motion: reduce) { .la-hot-air-balloon .la-hot-air-balloon__envelope, .la-hot-air-balloon .la-hot-air-balloon__fx-flame { animation: none !important; } }
`

export function HotAirBalloonIcon({ size = 24, animate, className, ...props }: HotAirBalloonIconProps) {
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
      className={`la-hot-air-balloon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hot-air-balloon__envelope">
        <path d="M11.5 18C10 15 9 12 9 9a3 7 0 0 1 6 0c0 3-1 6-2.5 9" />
        <path d="M15 18c3-3 5-5 5-9A8 7 0 0 0 4 9c0 4 2 6 5 9" />
      </g>
      <path className="la-hot-air-balloon__fx-flame" fill="currentColor" stroke="none" d="M12 8.5c1 2.4 2.4 3.6 2.4 6 0 1.6-.8 2.8-1.4 3.5h-2c-.6-.7-1.4-1.9-1.4-3.5 0-2.4 1.4-3.6 2.4-6z" />
      <path d="M15 18H9v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1z" />
    </svg>
  )
}

export default HotAirBalloonIcon
