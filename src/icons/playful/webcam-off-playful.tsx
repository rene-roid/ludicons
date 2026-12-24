import { type SVGProps, useId } from 'react'

export interface WebcamOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not on camera: the slash pulls out and the webcam heals, its lens opens and the cat gets into the picture like on
// webcam; then the slash strikes across it, the cat is startled off and the lens shuts.
const css = `
.la-webcam-off-playful .la-webcam-off-playful__lens { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam-off-playful .la-webcam-off-playful__fx-cat-peek { transform-box: view-box; transform-origin: 0 0; }
.la-webcam-off-playful .la-webcam-off-playful__fx-cat { opacity: 0; }
.la-webcam-off-playful .la-webcam-off-playful__fx-shut { opacity: 0; }
.la-webcam-off-playful .la-webcam-off-playful__fx-whole { opacity: 0; }
.la-webcam-off-playful:hover .la-webcam-off-playful__lens, .la-webcam-off-playful.la-on .la-webcam-off-playful__lens { animation: la-webcam-off-playful-zoom 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__fx-cat-peek, .la-webcam-off-playful.la-on .la-webcam-off-playful__fx-cat-peek { animation: la-webcam-off-playful-peek 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__fx-cat, .la-webcam-off-playful.la-on .la-webcam-off-playful__fx-cat { animation: la-webcam-off-playful-cat-show 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__fx-cat-eyes, .la-webcam-off-playful.la-on .la-webcam-off-playful__fx-cat-eyes { animation: la-webcam-off-playful-cat-eyes-hide 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__fx-shut, .la-webcam-off-playful.la-on .la-webcam-off-playful__fx-shut { animation: la-webcam-off-playful-shut-show 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__slash, .la-webcam-off-playful.la-on .la-webcam-off-playful__slash { animation: la-webcam-off-playful-slash 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__halo, .la-webcam-off-playful.la-on .la-webcam-off-playful__halo { animation: la-webcam-off-playful-slash 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__jolt, .la-webcam-off-playful.la-on .la-webcam-off-playful__jolt { animation: la-webcam-off-playful-jolt 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__parts, .la-webcam-off-playful.la-on .la-webcam-off-playful__parts { animation: la-webcam-off-playful-parts-hide 1.12s both; }
.la-webcam-off-playful:hover .la-webcam-off-playful__fx-whole, .la-webcam-off-playful.la-on .la-webcam-off-playful__fx-whole { animation: la-webcam-off-playful-whole-show 1.12s both; }
@keyframes la-webcam-off-playful-zoom {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  8.93% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.64% { transform: scale(2.6); stroke-width: .77px; animation-timing-function: linear; }
  82.14% { transform: scale(2.6); stroke-width: .77px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.64%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-off-playful-peek {
  0% { transform: translate(12px, 23px) rotate(0deg); animation-timing-function: linear; }
  18.75% { transform: translate(12px, 23px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.46% { transform: translate(12px, 15.8px) rotate(0deg); animation-timing-function: linear; }
  37.5% { transform: translate(12px, 15.8px) rotate(0deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47.32% { transform: translate(12px, 11px) rotate(0deg); animation-timing-function: linear; }
  76.79% { transform: translate(12px, 11px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.93%, 100% { transform: translate(12px, 23px) rotate(0deg); }
}
@keyframes la-webcam-off-playful-cat-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.86% { opacity: 1; animation-timing-function: steps(1, end); }
  83.93%, 100% { opacity: 0; }
}
@keyframes la-webcam-off-playful-cat-eyes-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  54.46% { opacity: 0; animation-timing-function: steps(1, end); }
  60.71%, 100% { opacity: 1; }
}
@keyframes la-webcam-off-playful-shut-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.46% { opacity: 1; animation-timing-function: steps(1, end); }
  60.71%, 100% { opacity: 0; }
}
@keyframes la-webcam-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  10.8% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  65.18% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.98%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-webcam-off-playful-jolt {
  0% { transform: none; animation-timing-function: linear; }
  70.54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.52%, 100% { transform: none; }
}
@keyframes la-webcam-off-playful-parts-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  98.21%, 100% { opacity: 1; }
}
@keyframes la-webcam-off-playful-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  98.21%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-webcam-off-playful .la-webcam-off-playful__lens, .la-webcam-off-playful .la-webcam-off-playful__fx-cat-peek, .la-webcam-off-playful .la-webcam-off-playful__fx-cat, .la-webcam-off-playful .la-webcam-off-playful__fx-cat-eyes, .la-webcam-off-playful .la-webcam-off-playful__fx-shut, .la-webcam-off-playful .la-webcam-off-playful__slash, .la-webcam-off-playful .la-webcam-off-playful__halo, .la-webcam-off-playful .la-webcam-off-playful__jolt, .la-webcam-off-playful .la-webcam-off-playful__parts, .la-webcam-off-playful .la-webcam-off-playful__fx-whole { animation: none !important; } }
`

export function WebcamOffPlayfulIcon({ size = 24, animate, className, ...props }: WebcamOffPlayfulIconProps) {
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
      className={`la-webcam-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-webcam-off-playful-glass-${uid}`}>
          <circle cx="12" cy="10" r="7.3" />
        </clipPath>
        <mask id={`la-webcam-off-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="-8" y="-8" width="16" height="20">
          <path fill="#fff" stroke="none" d="M-8-8H8v20H-8z" />
          <path className="la-webcam-off-playful__fx-cat-eyes" stroke="#000" strokeWidth={1.9} d="M-2.2-1v.7M2.2-1v.7" />
          <path className="la-webcam-off-playful__fx-shut" stroke="#000" strokeWidth={1.1} d="M-3.2-.9q1 1 2 0M1.2-.9q1 1 2 0" />
          <path stroke="#000" strokeWidth={1.1} d="M-1.2 1.6Q-.5 2.3 0 1.5.5 2.3 1.2 1.6" />
        </mask>
        <mask id={`la-webcam-off-playful-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-webcam-off-playful__halo" pathLength={1} stroke="#000" strokeWidth={3.2} strokeLinecap="butt" d="M2.4.4 24 22" />
        </mask>
      </defs>
      <g className="la-webcam-off-playful__jolt">
        <path d="M12 22v-4" />
        <path d="M7 22h10" />
        <g className="la-webcam-off-playful__parts">
          <path d="M12.754 7.096a3 3 0 0 1 2.15 2.15" />
          <path d="M12.863 12.873a3 3 0 0 1-3.736-3.735" />
          <path d="M16.566 16.57A8 8 0 0 1 5.43 5.433" />
          <path d="M8.478 2.817a8 8 0 0 1 10.705 10.705" />
        </g>
        <g mask={`url(#la-webcam-off-playful-cut-${uid})`}>
          <g className="la-webcam-off-playful__fx-whole">
            <circle className="la-webcam-off-playful__fx-whole-rim" cx="12" cy="10" r="8" />
            <circle className="la-webcam-off-playful__lens la-webcam-off-playful__fx-whole-lens" cx="12" cy="10" r="3" />
          </g>
          <g clipPath={`url(#la-webcam-off-playful-glass-${uid})`}>
            <g className="la-webcam-off-playful__fx-cat">
              <g className="la-webcam-off-playful__fx-cat-peek">
                <path className="la-webcam-off-playful__fx-cat-head" mask={`url(#la-webcam-off-playful-face-${uid})`} fill="currentColor" strokeWidth={.8} d="M-4.7-5.4-2.4-3.9Q0-4.5 2.4-3.9L4.7-5.4Q5.3-2 5-.1 4.7 2.2 3 3.4 5 5.5 5 9H-5Q-5 5.5-3 3.4-4.7 2.2-5-.1-5.3-2-4.7-5.4z" />
              </g>
            </g>
          </g>
        </g>
        <path className="la-webcam-off-playful__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default WebcamOffPlayfulIcon
