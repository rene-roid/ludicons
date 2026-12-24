import { type SVGProps, useId } from 'react'

export interface UmbrellaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Here comes the rain: the umbrella is folded up tight when it starts to pour; it springs open, dark and taut, and from then on
// the rain only bounces off the top of it while it stays dry underneath, until the shower has passed.
const css = `
.la-umbrella .la-umbrella__fx-canopy, .la-umbrella .la-umbrella__fx-ribs, .la-umbrella .la-umbrella__fx-dry, .la-umbrella .la-umbrella__fx-rain-a, .la-umbrella .la-umbrella__fx-rain-b, .la-umbrella .la-umbrella__fx-splash-1, .la-umbrella .la-umbrella__fx-splash-2, .la-umbrella .la-umbrella__fx-splash-3, .la-umbrella .la-umbrella__fx-splash-4 { opacity: 0; }
.la-umbrella:hover .la-umbrella__canopy, .la-umbrella.la-on .la-umbrella__canopy { animation: la-umbrella-canopy 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-canopy, .la-umbrella.la-on .la-umbrella__fx-canopy { animation: la-umbrella-fx-canopy 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-ribs, .la-umbrella.la-on .la-umbrella__fx-ribs { animation: la-umbrella-ribs 1.25s both; }
.la-umbrella:hover .la-umbrella__wet, .la-umbrella.la-on .la-umbrella__wet { animation: la-umbrella-wet 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-dry, .la-umbrella.la-on .la-umbrella__fx-dry { animation: la-umbrella-dry 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-rain-a, .la-umbrella.la-on .la-umbrella__fx-rain-a { animation: la-umbrella-rain-a 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-rain-b, .la-umbrella.la-on .la-umbrella__fx-rain-b { animation: la-umbrella-rain-b 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-splash-1, .la-umbrella.la-on .la-umbrella__fx-splash-1 { animation: la-umbrella-splash-1 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-splash-2, .la-umbrella.la-on .la-umbrella__fx-splash-2 { animation: la-umbrella-splash-2 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-splash-3, .la-umbrella.la-on .la-umbrella__fx-splash-3 { animation: la-umbrella-splash-3 1.25s both; }
.la-umbrella:hover .la-umbrella__fx-splash-4, .la-umbrella.la-on .la-umbrella__fx-splash-4 { animation: la-umbrella-splash-4 1.25s both; }
@keyframes la-umbrella-canopy {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  98.4% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-umbrella-fx-canopy {
  0% { opacity: 0; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { opacity: 1; d: path("M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z"); fill-opacity: 1; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; d: path("M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z"); fill-opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43.2% { opacity: 1; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 1; animation-timing-function: steps(1, end); }
  85.6% { opacity: 1; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 1; animation-timing-function: linear; }
  85.7% { opacity: 1; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 0; animation-timing-function: steps(1, end); }
  98.4% { opacity: 0; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 0; }
  100% { opacity: 0; d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); fill-opacity: 0; }
}
@keyframes la-umbrella-ribs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1; animation-timing-function: steps(1, end); }
  85.6% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-umbrella-wet {
  0% { d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); animation-timing-function: steps(1, end); }
  1.6% { d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { d: path("M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z"); animation-timing-function: steps(1, end); }
  34.4% { d: path("M12.9 15.6C13.3 15.6 13.6 15 13.4 14.4C13.1 11 12.6 7 12 4C11.4 7 10.9 11 10.6 14.4C10.4 15 10.7 15.6 11.1 15.6Z"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43.2% { d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); }
  100% { d: path("M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z"); }
}
@keyframes la-umbrella-dry {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37.6% { opacity: 1; animation-timing-function: steps(1, end); }
  99.2% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-umbrella-rain-a {
  0% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 43.5; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 43.5; animation-timing-function: linear; }
  85.5% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -22.5; animation-timing-function: steps(1, end); }
  85.6% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -22.5; }
  100% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -22.5; }
}
@keyframes la-umbrella-rain-b {
  0% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 47.5; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: 47.5; animation-timing-function: linear; }
  85.5% { opacity: 1; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -18.5; animation-timing-function: steps(1, end); }
  85.6% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -18.5; }
  100% { opacity: 0; stroke-dasharray: 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 5.4 2.6 300; stroke-dashoffset: -18.5; }
}
@keyframes la-umbrella-splash-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52.8% { opacity: 1; transform: translate(-1.68px, -2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.9% { opacity: 1; transform: translate(-2.4px, 0.4px); animation-timing-function: steps(1, end); }
  60% { opacity: 0; transform: translate(-2.4px, 0.4px); }
  100% { opacity: 0; transform: translate(-2.4px, 0.4px); }
}
@keyframes la-umbrella-splash-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  58.4% { opacity: 1; transform: translate(1.68px, -2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.5% { opacity: 1; transform: translate(2.4px, 0.4px); animation-timing-function: steps(1, end); }
  65.6% { opacity: 0; transform: translate(2.4px, 0.4px); }
  100% { opacity: 0; transform: translate(2.4px, 0.4px); }
}
@keyframes la-umbrella-splash-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  66.4% { opacity: 1; transform: translate(-1.54px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.5% { opacity: 1; transform: translate(-2.2px, 1.4px); animation-timing-function: steps(1, end); }
  73.6% { opacity: 0; transform: translate(-2.2px, 1.4px); }
  100% { opacity: 0; transform: translate(-2.2px, 1.4px); }
}
@keyframes la-umbrella-splash-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  72% { opacity: 1; transform: translate(1.54px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.1% { opacity: 1; transform: translate(2.2px, 1.4px); animation-timing-function: steps(1, end); }
  79.2% { opacity: 0; transform: translate(2.2px, 1.4px); }
  100% { opacity: 0; transform: translate(2.2px, 1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-umbrella .la-umbrella__canopy, .la-umbrella .la-umbrella__fx-canopy, .la-umbrella .la-umbrella__fx-ribs, .la-umbrella .la-umbrella__wet, .la-umbrella .la-umbrella__fx-dry, .la-umbrella .la-umbrella__fx-rain-a, .la-umbrella .la-umbrella__fx-rain-b, .la-umbrella .la-umbrella__fx-splash-1, .la-umbrella .la-umbrella__fx-splash-2, .la-umbrella .la-umbrella__fx-splash-3, .la-umbrella .la-umbrella__fx-splash-4 { animation: none !important; } }
`

export function UmbrellaIcon({ size = 24, animate, className, ...props }: UmbrellaIconProps) {
  const id = `la-umbrella-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-umbrella${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-rain`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-umbrella__wet" d="M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z" fill="#000" stroke="#000" strokeWidth={4.6} />
          <path d="M12 13v7a2 2 0 0 0 4 0" stroke="#000" strokeWidth={4.6} strokeLinecap="round" />
          <path className="la-umbrella__fx-dry" d="M0 11.5h24V24H0z" fill="#000" />
        </mask>
        <mask id={`${id}-ribs`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-umbrella__fx-ribs" d="M12 4C9.6 6.5 8.4 9.5 8.3 14M12 4C14.4 6.5 15.6 9.5 15.7 14" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <g mask={`url(#${id}-rain)`}>
        <path className="la-umbrella__fx-rain-a" d="M3.2 1.8V22.2" />
        <path className="la-umbrella__fx-rain-b" d="M8 1.8V22.2" />
        <path className="la-umbrella__fx-rain-b" d="M16 1.8V22.2" />
        <path className="la-umbrella__fx-rain-a" d="M20.8 1.8V22.2" />
      </g>
      <path d="M12 13v7a2 2 0 0 0 4 0" />
      <path d="M12 2v2" />
      <path className="la-umbrella__canopy" d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" />
      <g mask={`url(#${id}-ribs)`}>
        <path className="la-umbrella__fx-canopy" fill="currentColor" fillOpacity={0} d="M20.992 13C21.654 13 22.142 12.363 21.962 11.726C20.794 7.179 16.695 3.998 12 3.998C7.305 3.998 3.206 7.179 2.038 11.726C1.858 12.363 2.346 13 3.008 13Z" />
      </g>
      <circle className="la-umbrella__fx-splash-1" cx="4" cy="5.7" r="1.1" fill="currentColor" stroke="none" />
      <circle className="la-umbrella__fx-splash-2" cx="20" cy="5.7" r="1.1" fill="currentColor" stroke="none" />
      <circle className="la-umbrella__fx-splash-3" cx="8" cy="2.9" r="1.1" fill="currentColor" stroke="none" />
      <circle className="la-umbrella__fx-splash-4" cx="16" cy="2.9" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default UmbrellaIcon
