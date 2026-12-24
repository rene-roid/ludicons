import { useId, type SVGProps } from 'react'

export interface CircleChevronLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling the curtain: the chevron draws back, then dashes off to the left with a sheet of ink on its heels, cut to
// its own shape, until the whole ring is solid; the next chevron follows it in, white on black, and stops in the
// middle; then the back edge of the ink sweeps past the same way, giving it a push, and leaves it black on white
// again. The chevron is cut out of the ink wherever they overlap.
const css = `
.la-circle-chevron-left .la-circle-chevron-left__fx-ink, .la-circle-chevron-left .la-circle-chevron-left__fx-sheet, .la-circle-chevron-left .la-circle-chevron-left__fx-lead { opacity: 0; }
.la-circle-chevron-left:hover .la-circle-chevron-left__chevron, .la-circle-chevron-left.la-on .la-circle-chevron-left__chevron { animation: la-circle-chevron-left-push 1.08s both; }
.la-circle-chevron-left:hover .la-circle-chevron-left__fx-lead, .la-circle-chevron-left.la-on .la-circle-chevron-left__fx-lead { animation: la-circle-chevron-left-lead 1.08s both; }
.la-circle-chevron-left:hover .la-circle-chevron-left__cut, .la-circle-chevron-left.la-on .la-circle-chevron-left__cut { animation: la-circle-chevron-left-cut 1.08s both; }
.la-circle-chevron-left:hover .la-circle-chevron-left__fx-ink, .la-circle-chevron-left.la-on .la-circle-chevron-left__fx-ink { animation: la-circle-chevron-left-ink 1.08s both; }
@keyframes la-circle-chevron-left-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.89%, 17.59% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.04% { transform: translate(-14.9px, 0px); animation-timing-function: steps(1, end); }
  37.13% { transform: translate(14px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.48%, 70.37% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.7% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.3%, 100% { transform: none; }
}
@keyframes la-circle-chevron-left-lead {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.89%, 17.59% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.04% { opacity: 1; transform: translate(-14.9px, 0px); animation-timing-function: steps(1, end); }
  37.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-chevron-left-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.89% { opacity: 0; animation-timing-function: steps(1, end); }
  37.04%, 100% { opacity: 1; }
}
@keyframes la-circle-chevron-left-ink {
  0% { transform: translate(10.5px, 0px); opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { transform: translate(10.5px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.59% { transform: translate(0.2px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.04%, 68.52% { transform: translate(-16.3px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89% { transform: translate(-42px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  88.98%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-left .la-circle-chevron-left__chevron, .la-circle-chevron-left .la-circle-chevron-left__fx-lead, .la-circle-chevron-left .la-circle-chevron-left__cut, .la-circle-chevron-left .la-circle-chevron-left__fx-ink { animation: none !important; } }
`

export function CircleChevronLeftIcon({ size = 24, animate, className, ...props }: CircleChevronLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-circle-chevron-left-window-${uid}`
  const outsideId = `la-circle-chevron-left-outside-${uid}`
  const cutoutId = `la-circle-chevron-left-cutout-${uid}`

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
      className={`la-circle-chevron-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
        </mask>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-circle-chevron-left__fx-ink" fill="#000" stroke="none" d="M12 12L32 -8L59 -8L39 12L59 32L32 32z" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g className="la-circle-chevron-left__cut">
            <path className="la-circle-chevron-left__chevron" d="m14 16-4-4 4-4" stroke="#000" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <path className="la-circle-chevron-left__chevron" d="m14 16-4-4 4-4" />
      </g>
      <g mask={`url(#${cutoutId})`}>
        <path className="la-circle-chevron-left__fx-ink la-circle-chevron-left__fx-sheet" fill="currentColor" stroke="none" d="M12 12L32 -8L59 -8L39 12L59 32L32 32z" />
      </g>
      <g mask={`url(#${windowId})`}>
        <path className="la-circle-chevron-left__fx-lead" d="m14 16-4-4 4-4" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronLeftIcon
