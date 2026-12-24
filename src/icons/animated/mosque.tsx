import { type SVGProps, useId } from 'react'

export interface MosqueIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Night falls on the mosque: shadow climbs from the ground until it stands as a dark silhouette, its door and
// minaret window light up, and a star comes out beside the crescent; then day breaks from the top down.
const css = `
.la-mosque .la-mosque__fx-night { opacity: 0; }
.la-mosque .la-mosque__fx-lit { opacity: 0; }
.la-mosque .la-mosque__fx-lit-door, .la-mosque .la-mosque__fx-lit-window { transform-box: fill-box; transform-origin: bottom; }
.la-mosque .la-mosque__fx-star { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-mosque:hover .la-mosque__fx-night, .la-mosque.la-on .la-mosque__fx-night { animation: la-mosque-night-show 1.1s both; }
.la-mosque:hover .la-mosque__sweep, .la-mosque.la-on .la-mosque__sweep { animation: la-mosque-dusk 1.1s both; }
.la-mosque:hover .la-mosque__fx-lit, .la-mosque.la-on .la-mosque__fx-lit { animation: la-mosque-lit-show 1.1s both; }
.la-mosque:hover .la-mosque__fx-lit-door, .la-mosque.la-on .la-mosque__fx-lit-door, .la-mosque:hover .la-mosque__fx-lit-window, .la-mosque.la-on .la-mosque__fx-lit-window { animation: la-mosque-lamp 1.1s both; }
.la-mosque:hover .la-mosque__fx-star, .la-mosque.la-on .la-mosque__fx-star { animation: la-mosque-star 1.1s both; }
@keyframes la-mosque-night-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.42% { opacity: 1; animation-timing-function: steps(1, end); }
  93.75%, 100% { opacity: 0; }
}
@keyframes la-mosque-dusk {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  28.33% { transform: translateY(-24px); animation-timing-function: linear; }
  71.67% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-mosque-lit-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-mosque-lamp {
  0% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  31.67% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  43% { transform: none; animation-timing-function: linear; }
  64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79%, 100% { transform: scaleY(0); }
}
@keyframes la-mosque-star {
  0% { opacity: 0; transform: scale(.3) rotate(-45deg); animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: scale(.3) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67% { opacity: 1; transform: scale(.3) rotate(45deg); animation-timing-function: steps(1, end); }
  76.75%, 100% { opacity: 0; transform: scale(.3) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-mosque .la-mosque__fx-night, .la-mosque .la-mosque__sweep, .la-mosque .la-mosque__fx-lit, .la-mosque .la-mosque__fx-lit-door, .la-mosque .la-mosque__fx-lit-window, .la-mosque .la-mosque__fx-star { animation: none !important; } }
`

export function MosqueIcon({ size = 24, animate, className, ...props }: MosqueIconProps) {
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
      className={`la-mosque${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-mosque-dusk-${uid}`}>
          <rect className="la-mosque__sweep" x="0" y="24" width="24" height="24" />
        </clipPath>
        <mask id={`la-mosque-lit-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <g className="la-mosque__fx-lit">
            <path className="la-mosque__fx-lit-door" fill="#000" stroke="none" d="M11.9 25v-5.6a2.1 2.1 0 0 1 4.2 0V25z" />
            <path className="la-mosque__fx-lit-window" stroke="#000" strokeWidth={1.8} d="M5 13v2" />
          </g>
        </mask>
      </defs>
      <path d="M12.268 2a2 2 0 0 0 3.465 2" />
      <path d="M14 5v3" />
      <g mask={`url(#la-mosque-lit-${uid})`}>
        <path d="M16 22v-3a2 2 0 0 0-4 0v3" />
        <path d="M21 13c-.662-1.497-1.666-2.753-2.9-3.63C16.825 8.47 15.422 8 14 8s-2.826.47-4.1 1.37C8.668 10.248 7.663 11.504 7 13z" />
        <path d="M3 9h4" />
        <path d="M7 22V6a5 5 0 0 0-2-4 5 5 0 0 0-2 4v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <g clipPath={`url(#la-mosque-dusk-${uid})`}>
          <path className="la-mosque__fx-night" fill="currentColor" stroke="none" d="M5 2a5 5 0 0 1 2 4v7c.66-1.5 1.67-2.75 2.9-3.63C11.17 8.47 12.58 8 14 8s2.83.47 4.1 1.37c1.23.88 2.24 2.13 2.9 3.63v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a5 5 0 0 1 2-4z" />
        </g>
      </g>
      <path className="la-mosque__fx-star" fill="currentColor" strokeWidth={.6} d="M20.4 2.2q.4 1.9 2.2 2.3-1.8.4-2.2 2.3-.4-1.9-2.2-2.3 1.8-.4 2.2-2.3z" />
    </svg>
  )
}

export default MosqueIcon
