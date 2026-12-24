import { type SVGProps, useId } from 'react'

export interface FocusPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Macro shot: the brackets spread, the little ring turns out to be the heart of a flower and its petals pop open one
// after another, the brackets lock on (as in the scan icons), and click, the picture is taken: the frame fills and
// the flower is printed in it in white; the print clears from the middle outwards and the petals fold away again.
const css = `
.la-focus-playful .la-focus-playful__fx-cover { opacity: 0; }
.la-focus-playful .la-focus-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__tl { --x: -1; --y: -1; }
.la-focus-playful .la-focus-playful__tr { --x: 1; --y: -1; }
.la-focus-playful .la-focus-playful__br { --x: 1; --y: 1; }
.la-focus-playful .la-focus-playful__bl { --x: -1; --y: 1; }
.la-focus-playful .la-focus-playful__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__fx-photo { opacity: 0; }
.la-focus-playful .la-focus-playful__fx-p0 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__fx-p1 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__fx-p2 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__fx-p3 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful .la-focus-playful__fx-p4 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-focus-playful:hover .la-focus-playful__corner, .la-focus-playful.la-on .la-focus-playful__corner { animation: la-focus-playful-lock 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-photo, .la-focus-playful.la-on .la-focus-playful__fx-photo { animation: la-focus-playful-photo 1.35s steps(1, end) both; }
.la-focus-playful:hover .la-focus-playful__ring, .la-focus-playful.la-on .la-focus-playful__ring { animation: la-focus-playful-thump 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-p0, .la-focus-playful.la-on .la-focus-playful__fx-p0 { animation: la-focus-playful-bloom-0 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-p1, .la-focus-playful.la-on .la-focus-playful__fx-p1 { animation: la-focus-playful-bloom-1 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-p2, .la-focus-playful.la-on .la-focus-playful__fx-p2 { animation: la-focus-playful-bloom-2 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-p3, .la-focus-playful.la-on .la-focus-playful__fx-p3 { animation: la-focus-playful-bloom-3 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-p4, .la-focus-playful.la-on .la-focus-playful__fx-p4 { animation: la-focus-playful-bloom-4 1.35s both; }
.la-focus-playful:hover .la-focus-playful__fx-cover, .la-focus-playful.la-on .la-focus-playful__fx-cover { animation: la-focus-playful-photo 1.35s steps(1, end) both; }
.la-focus-playful:hover .la-focus-playful__hole, .la-focus-playful.la-on .la-focus-playful__hole { animation: la-focus-playful-clear 1.35s both; }
@keyframes la-focus-playful-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.63%, 41.48% { transform: translate(calc(var(--x) * 1.6px), calc(var(--y) * 1.6px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.41%, 72.96% { transform: translate(calc(var(--x) * .8px), calc(var(--y) * .8px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.11%, 100% { transform: none; }
}
@keyframes la-focus-playful-photo {
  0% { opacity: 0; }
  51.11% { opacity: 1; }
  73.33%, 100% { opacity: 0; }
}
@keyframes la-focus-playful-thump {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.3%, 100% { transform: none; }
}
@keyframes la-focus-playful-bloom-0 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  9.63% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.48%, 74.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.15% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  88.22%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-focus-playful-bloom-1 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  13.7% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.56%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.07% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  90.15%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-focus-playful-bloom-2 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  17.78% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.63%, 77.93% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  92.07%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-focus-playful-bloom-3 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  21.85% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.7%, 79.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.93% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-focus-playful-bloom-4 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  25.93% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.78%, 81.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.85% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-focus-playful-clear {
  0%, 58.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  72.96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-focus-playful .la-focus-playful__hole, .la-focus-playful .la-focus-playful__fx-cover, .la-focus-playful .la-focus-playful__corner, .la-focus-playful .la-focus-playful__fx-photo, .la-focus-playful .la-focus-playful__ring, .la-focus-playful .la-focus-playful__fx-p0, .la-focus-playful .la-focus-playful__fx-p1, .la-focus-playful .la-focus-playful__fx-p2, .la-focus-playful .la-focus-playful__fx-p3, .la-focus-playful .la-focus-playful__fx-p4 { animation: none !important; } }
`

export function FocusPlayfulIcon({ size = 24, animate, className, ...props }: FocusPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const printId = `la-focus-playful-print-${uid}`
  const heartId = `la-focus-playful-heart-${uid}`
  const liveId = `la-focus-playful-live-${uid}`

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
      className={`la-focus-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={printId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <circle cx="12" cy="6" r="2.800" transform="rotate(0 12 12)" />
            <circle cx="12" cy="6" r="2.800" transform="rotate(72 12 12)" />
            <circle cx="12" cy="6" r="2.800" transform="rotate(144 12 12)" />
            <circle cx="12" cy="6" r="2.800" transform="rotate(216 12 12)" />
            <circle cx="12" cy="6" r="2.800" transform="rotate(288 12 12)" />
          </g>
          <circle cx="12" cy="12" r="4.900" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="3" fill="none" stroke="#000" />
          <circle className="la-focus-playful__hole" cx="12" cy="12" r="15" fill="#000" stroke="none" />
        </mask>
        <mask id={heartId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="4.900" fill="#000" stroke="none" />
        </mask>
        <mask id={liveId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-focus-playful__fx-cover" width="24" height="24" fill="#000" stroke="none" />
          <circle className="la-focus-playful__hole" cx="12" cy="12" r="15" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${liveId})`}>
        <circle className="la-focus-playful__ring" cx="12" cy="12" r="3" />
        <path className="la-focus-playful__corner la-focus-playful__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path className="la-focus-playful__corner la-focus-playful__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path className="la-focus-playful__corner la-focus-playful__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path className="la-focus-playful__corner la-focus-playful__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <g mask={`url(#${heartId})`} fill="currentColor" stroke="none">
          <g className="la-focus-playful__fx-p0">
            <circle className="la-focus-playful__fx-p0-petal" cx="12" cy="6" r="2.8" transform="rotate(0 12 12)" />
          </g>
          <g className="la-focus-playful__fx-p1">
            <circle className="la-focus-playful__fx-p1-petal" cx="12" cy="6" r="2.8" transform="rotate(72 12 12)" />
          </g>
          <g className="la-focus-playful__fx-p2">
            <circle className="la-focus-playful__fx-p2-petal" cx="12" cy="6" r="2.8" transform="rotate(144 12 12)" />
          </g>
          <g className="la-focus-playful__fx-p3">
            <circle className="la-focus-playful__fx-p3-petal" cx="12" cy="6" r="2.8" transform="rotate(216 12 12)" />
          </g>
          <g className="la-focus-playful__fx-p4">
            <circle className="la-focus-playful__fx-p4-petal" cx="12" cy="6" r="2.8" transform="rotate(288 12 12)" />
          </g>
        </g>
      </g>
      <rect className="la-focus-playful__fx-photo" mask={`url(#${printId})`} x="1.2" y="1.2" width="21.6" height="21.6" rx="3.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default FocusPlayfulIcon
