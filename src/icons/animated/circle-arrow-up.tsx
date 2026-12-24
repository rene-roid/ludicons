import { useId, type SVGProps } from 'react'

export interface CircleArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A direction sign lights up: ink floods the ring up until it is a solid sign with a white arrow, and arrows stream
// through it the way it points, one after another, slowing down until the last one stops in the middle; then the light
// runs out the same way and the arrow is black again. Whatever part of an arrow is over the ink is cut out of it, so
// it is always white on black or black on white.
const css = `
.la-circle-arrow-up .la-circle-arrow-up__fx-ink, .la-circle-arrow-up .la-circle-arrow-up__fx-lit { opacity: 0; }
.la-circle-arrow-up .la-circle-arrow-up__fx-next { opacity: 0; }
.la-circle-arrow-up:hover .la-circle-arrow-up__run, .la-circle-arrow-up.la-on .la-circle-arrow-up__run { animation: la-circle-arrow-up-run 1.15s both; }
.la-circle-arrow-up:hover .la-circle-arrow-up__fx-ink, .la-circle-arrow-up.la-on .la-circle-arrow-up__fx-ink { animation: la-circle-arrow-up-ink 1.15s both; }
.la-circle-arrow-up:hover .la-circle-arrow-up__fx-next, .la-circle-arrow-up.la-on .la-circle-arrow-up__fx-next { animation: la-circle-arrow-up-next 1.15s both; }
@keyframes la-circle-arrow-up-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  76.52%, 93.04% { transform: translate(0px, -30px); animation-timing-function: steps(1, end); }
  93.13%, 100% { transform: none; }
}
@keyframes la-circle-arrow-up-ink {
  0% { transform: translate(0px, 24px); opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { transform: translate(0px, 24px); opacity: 1; animation-timing-function: linear; }
  5.22% { transform: translate(0px, 22px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61%, 74.78% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: translate(0px, -22px); opacity: 1; animation-timing-function: steps(1, end); }
  92.26%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-arrow-up-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.26% { opacity: 1; animation-timing-function: steps(1, end); }
  93.13%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-up .la-circle-arrow-up__run, .la-circle-arrow-up .la-circle-arrow-up__fx-ink, .la-circle-arrow-up .la-circle-arrow-up__fx-next { animation: none !important; } }
`

export function CircleArrowUpIcon({ size = 24, animate, className, ...props }: CircleArrowUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-circle-arrow-up-outside-${uid}`
  const cutoutId = `la-circle-arrow-up-cutout-${uid}`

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
      className={`la-circle-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <rect className="la-circle-arrow-up__fx-ink" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g className="la-circle-arrow-up__run" stroke="#000">
            <path d="m16 12-4-4-4 4" />
            <path d="M12 16V8" />
            <g transform="translate(0 15)"><path d="m16 12-4-4-4 4" /><path d="M12 16V8" /></g>
            <g transform="translate(0 30)"><path d="m16 12-4-4-4 4" /><path d="M12 16V8" /></g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <g className="la-circle-arrow-up__run">
          <path d="m16 12-4-4-4 4" />
          <path d="M12 16V8" />
          <path className="la-circle-arrow-up__fx-next" d="m16 12-4-4-4 4" transform="translate(0 15)" />
          <path className="la-circle-arrow-up__fx-next" d="M12 16V8" transform="translate(0 15)" />
          <path className="la-circle-arrow-up__fx-next" d="m16 12-4-4-4 4" transform="translate(0 30)" />
          <path className="la-circle-arrow-up__fx-next" d="M12 16V8" transform="translate(0 30)" />
        </g>
      </g>
      <g mask={`url(#${cutoutId})`}>
        <rect className="la-circle-arrow-up__fx-ink la-circle-arrow-up__fx-lit" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleArrowUpIcon
