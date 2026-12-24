import { type SVGProps, useId } from 'react'

export interface CloudSunRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo: the rain cloud, its drops hanging under it, drifts up over the sun, its rays go out and it is gone; and
// as the cloud drifts back off, there is the sun, popping up from behind it with a big smile, its rays beaming by
// turns; then it sinks back to where it was. The sun is hidden by the moving cloud's silhouette, padded; the big sun
// with the face is a stand-in for the drawn arc. Shared with cloud-sun.
const css = `
.la-cloud-sun-rain .la-cloud-sun-rain__fx-disc, .la-cloud-sun-rain .la-cloud-sun-rain__fx-face, .la-cloud-sun-rain .la-cloud-sun-rain__fx-beam-a, .la-cloud-sun-rain .la-cloud-sun-rain__fx-beam-b { opacity: 0; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__cloud, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__cloud { animation: la-cloud-sun-rain-cloud 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__shade, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__shade { animation: la-cloud-sun-rain-cloud 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__arc, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__arc { animation: la-cloud-sun-rain-arc 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__sun, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__sun { animation: la-cloud-sun-rain-sun 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-disc, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-disc { animation: la-cloud-sun-rain-show-disc 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-face, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-face { animation: la-cloud-sun-rain-show-face 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-beam-a, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-beam-a { animation: la-cloud-sun-rain-show-beam-a 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__fx-beam-b, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__fx-beam-b { animation: la-cloud-sun-rain-show-beam-b 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-tl, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-tl { animation: la-cloud-sun-rain-ray-tl 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-t, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-t { animation: la-cloud-sun-rain-ray-t 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-tr, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-tr { animation: la-cloud-sun-rain-ray-tr 1.55s both; }
.la-cloud-sun-rain:hover .la-cloud-sun-rain__ray-r, .la-cloud-sun-rain.la-on .la-cloud-sun-rain__ray-r { animation: la-cloud-sun-rain-ray-r 1.55s both; }
@keyframes la-cloud-sun-rain-cloud {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.29%, 29.03% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.61%, 100% { transform: none; }
}
@keyframes la-cloud-sun-rain-arc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.97% { opacity: 0; animation-timing-function: steps(1, end); }
  92.26%, 100% { opacity: 1; }
}
@keyframes la-cloud-sun-rain-sun {
  0%, 30.32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.03%, 76.77% { transform: translate(2.2px, -2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.97%, 100% { transform: none; }
}
@keyframes la-cloud-sun-rain-show-disc {
  0% { opacity: 0; r: 4px; animation-timing-function: steps(1, end); }
  25.81%, 30.32% { opacity: 1; r: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.03%, 76.77% { opacity: 1; r: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.97% { opacity: 1; r: 4px; animation-timing-function: steps(1, end); }
  92.26%, 100% { opacity: 0; r: 4px; }
}
@keyframes la-cloud-sun-rain-show-face {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.81% { opacity: 1; animation-timing-function: steps(1, end); }
  77.42%, 100% { opacity: 0; }
}
@keyframes la-cloud-sun-rain-show-beam-a {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  49.03% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.9% { opacity: 1; stroke-dasharray: .7 9; animation-timing-function: steps(1, end); }
  61.29% { opacity: 1; stroke-dasharray: 0.7 9; animation-timing-function: steps(1, end); }
  68.39% { opacity: 1; stroke-dasharray: 0.02 9; animation-timing-function: steps(1, end); }
  75.48%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-cloud-sun-rain-show-beam-b {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  51.61% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.48% { opacity: 1; stroke-dasharray: .7 9; animation-timing-function: steps(1, end); }
  61.29% { opacity: 1; stroke-dasharray: 0.02 9; animation-timing-function: steps(1, end); }
  68.39% { opacity: 1; stroke-dasharray: 0.7 9; animation-timing-function: steps(1, end); }
  75.48%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-cloud-sun-rain-ray-tl {
  0%, 2.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  9.68%, 84.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.26%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-rain-ray-t {
  0%, 2.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  9.68%, 86.45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.19%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-rain-ray-tr {
  0%, 2.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  9.68%, 88.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.13%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-rain-ray-r {
  0%, 2.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  9.68%, 90.32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.06%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sun-rain .la-cloud-sun-rain__cloud, .la-cloud-sun-rain .la-cloud-sun-rain__shade, .la-cloud-sun-rain .la-cloud-sun-rain__arc, .la-cloud-sun-rain .la-cloud-sun-rain__sun, .la-cloud-sun-rain .la-cloud-sun-rain__fx-disc, .la-cloud-sun-rain .la-cloud-sun-rain__fx-face, .la-cloud-sun-rain .la-cloud-sun-rain__fx-beam-a, .la-cloud-sun-rain .la-cloud-sun-rain__fx-beam-b, .la-cloud-sun-rain .la-cloud-sun-rain__ray-tl, .la-cloud-sun-rain .la-cloud-sun-rain__ray-t, .la-cloud-sun-rain .la-cloud-sun-rain__ray-tr, .la-cloud-sun-rain .la-cloud-sun-rain__ray-r { animation: none !important; } }
`

export function CloudSunRainIcon({ size = 24, animate, className, ...props }: CloudSunRainIconProps) {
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
      className={`la-cloud-sun-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-cloud-sun-rain-shade-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cloud-sun-rain__shade" fill="#000" stroke="#000" strokeWidth={4.4} d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
        </mask>
      </defs>
      <path className="la-cloud-sun-rain__ray-t" pathLength={1} d="M12 2v2" />
      <path className="la-cloud-sun-rain__ray-tl" pathLength={1} d="m4.93 4.93 1.41 1.41" />
      <path className="la-cloud-sun-rain__ray-r" pathLength={1} d="M20 12h2" />
      <path className="la-cloud-sun-rain__ray-tr" pathLength={1} d="m19.07 4.93-1.41 1.41" />
      <g mask={`url(#la-cloud-sun-rain-shade-${uid})`}>
        <path className="la-cloud-sun-rain__arc" d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
        <g className="la-cloud-sun-rain__sun">
          <circle className="la-cloud-sun-rain__fx-disc" cx="12" cy="12" r="4" />
          <path className="la-cloud-sun-rain__fx-face" strokeWidth={1.7} d="M10.4 11.2v.3M13.9 11.2v.3" />
          <path className="la-cloud-sun-rain__fx-face" strokeWidth={1.3} d="M10.2 13.3a2.6 2.6 0 0 0 3.9 0" />
        </g>
      </g>
      <g transform="translate(14.2 9.8)" strokeWidth={1.8}>
        <path className="la-cloud-sun-rain__fx-beam-a" d="M0-7.8V-9" />
        <path className="la-cloud-sun-rain__fx-beam-b" d="m5.5-5.5.9-.9" />
        <path className="la-cloud-sun-rain__fx-beam-a" d="M7.8 0H9" />
        <path className="la-cloud-sun-rain__fx-beam-b" d="m5.5 5.5.9.9" />
        <path className="la-cloud-sun-rain__fx-beam-b" d="m-5.5-5.5-.9-.9" />
      </g>
      <g className="la-cloud-sun-rain__cloud">
        <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
        <path d="M11 20v2" />
        <path d="M7 19v2" />
      </g>
    </svg>
  )
}

export default CloudSunRainIcon
