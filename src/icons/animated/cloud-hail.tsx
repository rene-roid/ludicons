import { type SVGProps } from 'react'

export interface CloudHailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hailstones the size of golf balls: three of them swell up inside the cloud and drop out of it one by one, left,
// right and middle, and each one smashes on the ground into chips that fly off both ways, the cloud giving a jolt as
// it lets go. Then it is back to a common hail.
const css = `
.la-cloud-hail .la-cloud-hail__fx-ball-l, .la-cloud-hail .la-cloud-hail__fx-chip-l, .la-cloud-hail .la-cloud-hail__fx-ball-r, .la-cloud-hail .la-cloud-hail__fx-chip-r, .la-cloud-hail .la-cloud-hail__fx-ball-m, .la-cloud-hail .la-cloud-hail__fx-chip-m { opacity: 0; }
.la-cloud-hail .la-cloud-hail__fx-ball-l { transform-box: view-box; transform-origin: 8px 20.4px; }
.la-cloud-hail .la-cloud-hail__stone-l { transform-box: view-box; transform-origin: 8px 20px; }
.la-cloud-hail .la-cloud-hail__fx-ball-r { transform-box: view-box; transform-origin: 16px 20.4px; }
.la-cloud-hail .la-cloud-hail__stone-r { transform-box: view-box; transform-origin: 16px 20px; }
.la-cloud-hail .la-cloud-hail__fx-ball-m { transform-box: view-box; transform-origin: 12px 20.4px; }
.la-cloud-hail .la-cloud-hail__stone-m { transform-box: view-box; transform-origin: 12px 22px; }
.la-cloud-hail:hover .la-cloud-hail__cloud, .la-cloud-hail.la-on .la-cloud-hail__cloud { animation: la-cloud-hail-cloud 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-ball-l, .la-cloud-hail.la-on .la-cloud-hail__fx-ball-l { animation: la-cloud-hail-show-ball-l 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-chip-l, .la-cloud-hail.la-on .la-cloud-hail__fx-chip-l { animation: la-cloud-hail-show-chip-l 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__streak-l, .la-cloud-hail.la-on .la-cloud-hail__streak-l { animation: la-cloud-hail-streak-l 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-l, .la-cloud-hail.la-on .la-cloud-hail__stone-l { animation: la-cloud-hail-stone-l 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-ball-r, .la-cloud-hail.la-on .la-cloud-hail__fx-ball-r { animation: la-cloud-hail-show-ball-r 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-chip-r, .la-cloud-hail.la-on .la-cloud-hail__fx-chip-r { animation: la-cloud-hail-show-chip-r 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__streak-r, .la-cloud-hail.la-on .la-cloud-hail__streak-r { animation: la-cloud-hail-streak-r 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-r, .la-cloud-hail.la-on .la-cloud-hail__stone-r { animation: la-cloud-hail-stone-r 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-ball-m, .la-cloud-hail.la-on .la-cloud-hail__fx-ball-m { animation: la-cloud-hail-show-ball-m 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__fx-chip-m, .la-cloud-hail.la-on .la-cloud-hail__fx-chip-m { animation: la-cloud-hail-show-chip-m 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__streak-m, .la-cloud-hail.la-on .la-cloud-hail__streak-m { animation: la-cloud-hail-streak-m 1.15s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-m, .la-cloud-hail.la-on .la-cloud-hail__stone-m { animation: la-cloud-hail-stone-m 1.15s both; }
@keyframes la-cloud-hail-cloud {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.65% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.96% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-cloud-hail-show-ball-l {
  0% { opacity: 0; transform: translateY(-11px) scale(.3); animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; transform: translateY(-11px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.04% { opacity: 1; transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.09% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  29.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-hail-show-chip-l {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29.13% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.62; animation-timing-function: steps(1, end); }
  42.61%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.62; }
}
@keyframes la-cloud-hail-streak-l {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  5.3% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  77.39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-hail-stone-l {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.7% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  82.61% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.17%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-hail-show-ball-r {
  0% { opacity: 0; transform: translateY(-11px) scale(.3); animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; transform: translateY(-11px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.57% { opacity: 1; transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.61% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45.65%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-hail-show-chip-r {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.65% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.52% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.62; animation-timing-function: steps(1, end); }
  59.13%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.62; }
}
@keyframes la-cloud-hail-streak-r {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.96% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  7.04% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  80.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.43%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-hail-stone-r {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.43% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  86.09% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.65%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-hail-show-ball-m {
  0% { opacity: 0; transform: translateY(-11px) scale(.3); animation-timing-function: steps(1, end); }
  38.26% { opacity: 1; transform: translateY(-11px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09% { opacity: 1; transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.13% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62.17%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-hail-show-chip-m {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.17% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.04% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.62; animation-timing-function: steps(1, end); }
  75.65%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.62; }
}
@keyframes la-cloud-hail-streak-m {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  8.78% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  84.35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.91%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-hail-stone-m {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.17% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  89.57% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.13%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-hail .la-cloud-hail__cloud, .la-cloud-hail .la-cloud-hail__fx-ball-l, .la-cloud-hail .la-cloud-hail__fx-chip-l, .la-cloud-hail .la-cloud-hail__streak-l, .la-cloud-hail .la-cloud-hail__stone-l, .la-cloud-hail .la-cloud-hail__fx-ball-r, .la-cloud-hail .la-cloud-hail__fx-chip-r, .la-cloud-hail .la-cloud-hail__streak-r, .la-cloud-hail .la-cloud-hail__stone-r, .la-cloud-hail .la-cloud-hail__fx-ball-m, .la-cloud-hail .la-cloud-hail__fx-chip-m, .la-cloud-hail .la-cloud-hail__streak-m, .la-cloud-hail .la-cloud-hail__stone-m { animation: none !important; } }
`

export function CloudHailIcon({ size = 24, animate, className, ...props }: CloudHailIconProps) {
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
      className={`la-cloud-hail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cloud-hail__cloud" d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path className="la-cloud-hail__streak-r" pathLength={1} d="M16 14v2" />
      <path className="la-cloud-hail__streak-l" pathLength={1} d="M8 14v2" />
      <path className="la-cloud-hail__stone-r" d="M16 20h.01" />
      <path className="la-cloud-hail__stone-l" d="M8 20h.01" />
      <path className="la-cloud-hail__streak-m" pathLength={1} d="M12 16v2" />
      <path className="la-cloud-hail__stone-m" d="M12 22h.01" />
      <circle className="la-cloud-hail__fx-ball-l" cx="8" cy="20.4" r="2.7" fill="currentColor" stroke="none" />
      <path className="la-cloud-hail__fx-chip-l" pathLength={1} d="M6.4 21.6l-4.6-3.3" />
      <path className="la-cloud-hail__fx-chip-l" pathLength={1} d="M9.6 21.6l4.6-3.3" />
      <circle className="la-cloud-hail__fx-ball-r" cx="16" cy="20.4" r="2.7" fill="currentColor" stroke="none" />
      <path className="la-cloud-hail__fx-chip-r" pathLength={1} d="M14.4 21.6l-4.6-3.3" />
      <path className="la-cloud-hail__fx-chip-r" pathLength={1} d="M17.6 21.6l4.6-3.3" />
      <circle className="la-cloud-hail__fx-ball-m" cx="12" cy="20.4" r="2.7" fill="currentColor" stroke="none" />
      <path className="la-cloud-hail__fx-chip-m" pathLength={1} d="M10.4 21.6l-4.6-3.3" />
      <path className="la-cloud-hail__fx-chip-m" pathLength={1} d="M13.6 21.6l4.6-3.3" />
    </svg>
  )
}

export default CloudHailIcon
