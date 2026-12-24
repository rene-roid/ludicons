import { type SVGProps, useId } from 'react'

export interface GlobeCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loading the page: the check is drawn back and the globe fills up from the bottom, in three goes, its lines white
// in the ink; at a hundred per cent the check flicks out, done, and the ink runs off.
const css = `
.la-globe-check .la-globe-check__fx-ink { opacity: 0; }
.la-globe-check:hover .la-globe-check__fx-ink-edge, .la-globe-check.la-on .la-globe-check__fx-ink-edge { animation: la-globe-check-load 1.25s both; }
.la-globe-check:hover .la-globe-check__fx-ink, .la-globe-check.la-on .la-globe-check__fx-ink { animation: la-globe-check-ink-show 1.25s both; }
.la-globe-check:hover .la-globe-check__check, .la-globe-check.la-on .la-globe-check__check { animation: la-globe-check-flick 1.25s both; }
.la-globe-check:hover .la-globe-check__globe, .la-globe-check.la-on .la-globe-check__globe { animation: la-globe-check-done 1.25s both; }
@keyframes la-globe-check-load {
  0% { transform: translate(0px, 20px); animation-timing-function: steps(1, end); }
  7.2% { transform: translate(0px, 20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: translate(0px, 13px); animation-timing-function: linear; }
  24% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 7px); animation-timing-function: linear; }
  40% { transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { transform: none; animation-timing-function: linear; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: translate(0px, -22px); }
}
@keyframes la-globe-check-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.8% { opacity: 1; animation-timing-function: steps(1, end); }
  93.2%, 100% { opacity: 0; }
}
@keyframes la-globe-check-flick {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.2% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.5; animation-timing-function: linear; }
  49.6% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-globe-check-done {
  0% { transform: none; animation-timing-function: steps(1, end); }
  51.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-check .la-globe-check__fx-ink-edge, .la-globe-check .la-globe-check__fx-ink, .la-globe-check .la-globe-check__check, .la-globe-check .la-globe-check__globe { animation: none !important; } }
`

export function GlobeCheckIcon({ size = 24, animate, className, ...props }: GlobeCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-globe-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-globe-check-disc-${uid}`}>
          <path d="M12 2A10 10 0 1 0 22 12H8A14.5 14.5 0 0 1 12 2z" />
        </clipPath>
        <clipPath id={`la-globe-check-wet-${uid}`}>
          <path className="la-globe-check__fx-ink-edge" d="M1 1h22v22H1z" />
        </clipPath>
        <mask id={`la-globe-check-lines-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-globe-check__fx-ink">
            <path clipPath={`url(#la-globe-check-wet-${uid})`} stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M3.4 12H7.2M8 13c.3 3 1.6 6 3.4 8M16 13c-.3 3-1.6 6-3.4 8" />
          </g>
        </mask>
      </defs>
      <g className="la-globe-check__globe" mask={`url(#la-globe-check-lines-${uid})`}>
        <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10" />
        <g className="la-globe-check__fx-ink" clipPath={`url(#la-globe-check-disc-${uid})`}>
          <path className="la-globe-check__fx-ink-edge" fill="currentColor" stroke="none" d="M1 1h22v22H1z" />
        </g>
      </g>
      <path className="la-globe-check__check" pathLength={1} d="m15 6 2 2 4-4" />
    </svg>
  )
}

export default GlobeCheckIcon
