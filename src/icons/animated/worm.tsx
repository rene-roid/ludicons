import { type SVGProps, useId } from 'react'

export interface WormIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An inchworm move: the worm draws its tail up behind its head and gets short and plump, then stretches out again to
// its full length. The body is a thick stroke along its middle line with a thinner one cut out of it, so it can get
// shorter.
const css = `
.la-worm .la-worm__fx-body { opacity: 0; }
.la-worm:hover .la-worm__body, .la-worm.la-on .la-worm__body { animation: la-worm-body 1s both; }
.la-worm:hover .la-worm__fx-body, .la-worm.la-on .la-worm__fx-body { animation: la-worm-fx-body 1s both; }
.la-worm:hover .la-worm__inside, .la-worm.la-on .la-worm__inside { animation: la-worm-inside 1s both; }
@keyframes la-worm-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 1; }
}
@keyframes la-worm-fx-body {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 7px; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 7px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 48% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; stroke-width: 8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 7px; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 7px; }
}
@keyframes la-worm-inside {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: steps(1, end); }
  0.1% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 48% { stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-worm .la-worm__body, .la-worm .la-worm__fx-body, .la-worm .la-worm__inside { animation: none !important; } }
`

export function WormIcon({ size = 24, animate, className, ...props }: WormIconProps) {
  const id = `la-worm-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-worm${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-worm__inside" pathLength={1} stroke="#000" strokeWidth={3} d="M4.51 6.47 5.2 6.07A4.17 4.17 0 0 1 11.31 10.9L10.67 12.98A4.26 4.26 0 0 0 17.07 17.8L17.49 17.54" />
        </mask>
      </defs>
      <path d="m19 12-1.5 3" />
      <path d="M19.63 18.81 22 20" />
      <path className="la-worm__body" d="M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z" />
      <g mask={`url(#${id}-hollow)`}>
        <path className="la-worm__fx-body" pathLength={1} strokeWidth={7} d="M4.51 6.47 5.2 6.07A4.17 4.17 0 0 1 11.31 10.9L10.67 12.98A4.26 4.26 0 0 0 17.07 17.8L17.49 17.54" />
      </g>
    </svg>
  )
}

export default WormIcon
