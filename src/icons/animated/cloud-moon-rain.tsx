import { type SVGProps, useId } from 'react'

export interface CloudMoonRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo at night (cloud-sun's story): the rain cloud, its drops hanging under it, drifts up over the moon until it
// is gone, and as it drifts back off, there is the full moon with a big smile, two stars coming out beside it; it
// winks, and then the shadow slides back over it and it is a crescent again. The shadow is a real disc, as in moon:
// the rim shows only outside it, its own edge only inside the moon, and two round tips ride along where they cross.
const css = `
.la-cloud-moon-rain .la-cloud-moon-rain__fx-full, .la-cloud-moon-rain .la-cloud-moon-rain__fx-shadow, .la-cloud-moon-rain .la-cloud-moon-rain__fx-tip-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-tip-b, .la-cloud-moon-rain .la-cloud-moon-rain__fx-face, .la-cloud-moon-rain .la-cloud-moon-rain__fx-face-eye, .la-cloud-moon-rain .la-cloud-moon-rain__fx-wink, .la-cloud-moon-rain .la-cloud-moon-rain__fx-star-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-star-b { opacity: 0; }
.la-cloud-moon-rain .la-cloud-moon-rain__fx-star-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-star-b { transform-box: view-box; transform-origin: 0 0; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__cloud, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__cloud, .la-cloud-moon-rain:hover .la-cloud-moon-rain__shade, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__shade { animation: la-cloud-moon-rain-cloud 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__crescent, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__crescent { animation: la-cloud-moon-rain-crescent 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-full, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-full { animation: la-cloud-moon-rain-show-full 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__moon, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__moon { animation: la-cloud-moon-rain-moon 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__night, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__night { animation: la-cloud-moon-rain-night 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-face, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-face { animation: la-cloud-moon-rain-show-face 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-face-eye, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-face-eye { animation: la-cloud-moon-rain-show-face-eye 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-wink, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-wink { animation: la-cloud-moon-rain-show-wink 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-tip-a, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-tip-a { animation: la-cloud-moon-rain-show-tip-a 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-tip-b, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-tip-b { animation: la-cloud-moon-rain-show-tip-b 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-star-a, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-star-a { animation: la-cloud-moon-rain-show-star-a 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-star-b, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-star-b { animation: la-cloud-moon-rain-show-star-b 1.55s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-shadow, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-shadow { animation: la-cloud-moon-rain-show-shadow 1.55s both; }
@keyframes la-cloud-moon-rain-cloud {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.29%, 29.03% { transform: translate(6px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.61%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-crescent {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.26% { opacity: 0; animation-timing-function: steps(1, end); }
  97.42%, 100% { opacity: 1; }
}
@keyframes la-cloud-moon-rain-show-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.81% { opacity: 1; animation-timing-function: steps(1, end); }
  97.42%, 100% { opacity: 0; }
}
@keyframes la-cloud-moon-rain-moon {
  0%, 33.55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.03%, 64.52% { transform: translate(.8px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.26%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-night {
  0%, 70.32% { transform: translate(5.2px, -5.2px); animation-timing-function: linear; }
  70.39% { transform: translate(5.2px, -5.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.55%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-show-face {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.81% { opacity: 1; animation-timing-function: steps(1, end); }
  69.68%, 100% { opacity: 0; }
}
@keyframes la-cloud-moon-rain-show-face-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.81% { opacity: 1; animation-timing-function: steps(1, end); }
  54.84% { opacity: 0; animation-timing-function: steps(1, end); }
  63.87% { opacity: 1; animation-timing-function: steps(1, end); }
  69.68%, 100% { opacity: 0; }
}
@keyframes la-cloud-moon-rain-show-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.84% { opacity: 1; animation-timing-function: steps(1, end); }
  63.87%, 100% { opacity: 0; }
}
@keyframes la-cloud-moon-rain-show-tip-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  79.1% { opacity: 1; transform: translate(-1.42px, -3.54px); animation-timing-function: linear; }
  81.16% { opacity: 1; transform: translate(-0.45px, -1.97px); animation-timing-function: linear; }
  83.23% { opacity: 1; transform: translate(-0.16px, -1.09px); animation-timing-function: linear; }
  85.29% { opacity: 1; transform: translate(-0.05px, -0.52px); animation-timing-function: linear; }
  87.35% { opacity: 1; transform: translate(-0.01px, -0.20px); animation-timing-function: linear; }
  89.42% { opacity: 1; transform: translate(-0.00px, -0.06px); animation-timing-function: linear; }
  91.48% { opacity: 1; transform: translate(-0.00px, -0.01px); animation-timing-function: linear; }
  93.55%, 96.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-moon-rain-show-tip-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  79.1% { opacity: 1; transform: translate(3.54px, 1.42px); animation-timing-function: linear; }
  81.16% { opacity: 1; transform: translate(1.97px, 0.45px); animation-timing-function: linear; }
  83.23% { opacity: 1; transform: translate(1.09px, 0.16px); animation-timing-function: linear; }
  85.29% { opacity: 1; transform: translate(0.52px, 0.05px); animation-timing-function: linear; }
  87.35% { opacity: 1; transform: translate(0.20px, 0.01px); animation-timing-function: linear; }
  89.42% { opacity: 1; transform: translate(0.06px, 0.00px); animation-timing-function: linear; }
  91.48% { opacity: 1; transform: translate(0.01px, 0.00px); animation-timing-function: linear; }
  93.55%, 96.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-moon-rain-show-star-a {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  45.16% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.65% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.13% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  76.19%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-cloud-moon-rain-show-star-b {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  50.32% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.06% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.81% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  80.06%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-cloud-moon-rain-show-shadow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  70.32% { opacity: 1; animation-timing-function: steps(1, end); }
  97.42%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-moon-rain .la-cloud-moon-rain__cloud, .la-cloud-moon-rain .la-cloud-moon-rain__shade, .la-cloud-moon-rain .la-cloud-moon-rain__crescent, .la-cloud-moon-rain .la-cloud-moon-rain__fx-full, .la-cloud-moon-rain .la-cloud-moon-rain__moon, .la-cloud-moon-rain .la-cloud-moon-rain__night, .la-cloud-moon-rain .la-cloud-moon-rain__fx-face, .la-cloud-moon-rain .la-cloud-moon-rain__fx-face-eye, .la-cloud-moon-rain .la-cloud-moon-rain__fx-wink, .la-cloud-moon-rain .la-cloud-moon-rain__fx-tip-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-tip-b, .la-cloud-moon-rain .la-cloud-moon-rain__fx-star-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-star-b, .la-cloud-moon-rain .la-cloud-moon-rain__fx-shadow { animation: none !important; } }
`

export function CloudMoonRainIcon({ size = 24, animate, className, ...props }: CloudMoonRainIconProps) {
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
      className={`la-cloud-moon-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-cloud-moon-rain-shade-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-cloud-moon-rain__shade" fill="#000" stroke="#000" strokeWidth={4.4} d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-cloud-moon-rain-lit-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <circle className="la-cloud-moon-rain__night" cx="19.333" cy="5.667" r="4" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-cloud-moon-rain-disc-${uid}`}><circle cx="16" cy="9" r="6" /></clipPath>
      </defs>
      <g mask={`url(#la-cloud-moon-rain-shade-${uid})`}>
        <path className="la-cloud-moon-rain__crescent" d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36" />
        <g className="la-cloud-moon-rain__moon">
          <g mask={`url(#la-cloud-moon-rain-lit-${uid})`}><circle className="la-cloud-moon-rain__fx-full" cx="16" cy="9" r="6" /></g>
          <g clipPath={`url(#la-cloud-moon-rain-disc-${uid})`}><g className="la-cloud-moon-rain__night"><circle className="la-cloud-moon-rain__fx-shadow" cx="19.333" cy="5.667" r="4" /></g></g>
          <circle className="la-cloud-moon-rain__fx-tip-a" cx="21.99" cy="8.66" r="1" fill="currentColor" stroke="none" />
          <circle className="la-cloud-moon-rain__fx-tip-b" cx="16.34" cy="3.01" r="1" fill="currentColor" stroke="none" />
          <path className="la-cloud-moon-rain__fx-face" strokeWidth={1.4} d="M14.6 10.3a2.7 2.7 0 0 0 4 0" />
          <path className="la-cloud-moon-rain__fx-face" d="M14.4 7.5v.3" />
          <path className="la-cloud-moon-rain__fx-face-eye" d="M18.8 7.5v.3" />
          <path className="la-cloud-moon-rain__fx-wink" strokeWidth={1.4} d="M17.8 7.8h2" />
        </g>
      </g>
      <g transform="translate(5 5.2)"><path className="la-cloud-moon-rain__fx-star-a" fill="currentColor" stroke="none" d="M0 -3.6Q0.58 -0.58 3.6 0Q0.58 0.58 0 3.6Q-0.58 0.58 -3.6 0Q-0.58 -0.58 0 -3.6z" /></g>
      <g transform="translate(21 19.4)"><path className="la-cloud-moon-rain__fx-star-b" fill="currentColor" stroke="none" d="M0 -2.8Q0.45 -0.45 2.8 0Q0.45 0.45 0 2.8Q-0.45 0.45 -2.8 0Q-0.45 -0.45 0 -2.8z" /></g>
      <g className="la-cloud-moon-rain__cloud">
        <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
        <path d="M11 20v2" />
        <path d="M7 19v2" />
      </g>
    </svg>
  )
}

export default CloudMoonRainIcon
