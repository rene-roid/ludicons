import { type SVGProps, useId } from 'react'

export interface WebcamPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cat is on the call again: the lens opens wide, two ears and a pair of eyes come up from below, then the whole
// cat sits in the picture, blinks at everybody and ducks out again, and the lens closes back (base of webcam-*).
const css = `
.la-webcam-playful .la-webcam-playful__lens { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam-playful .la-webcam-playful__fx-cat-peek { transform-box: view-box; transform-origin: 0 0; }
.la-webcam-playful .la-webcam-playful__fx-cat { opacity: 0; }
.la-webcam-playful .la-webcam-playful__fx-shut { opacity: 0; }
.la-webcam-playful:hover .la-webcam-playful__lens, .la-webcam-playful.la-on .la-webcam-playful__lens { animation: la-webcam-playful-zoom 1.2s both; }
.la-webcam-playful:hover .la-webcam-playful__fx-cat-peek, .la-webcam-playful.la-on .la-webcam-playful__fx-cat-peek { animation: la-webcam-playful-peek 1.2s both; }
.la-webcam-playful:hover .la-webcam-playful__fx-cat, .la-webcam-playful.la-on .la-webcam-playful__fx-cat { animation: la-webcam-playful-cat-show 1.2s both; }
.la-webcam-playful:hover .la-webcam-playful__fx-cat-eyes, .la-webcam-playful.la-on .la-webcam-playful__fx-cat-eyes { animation: la-webcam-playful-cat-eyes-hide 1.2s both; }
.la-webcam-playful:hover .la-webcam-playful__fx-shut, .la-webcam-playful.la-on .la-webcam-playful__fx-shut { animation: la-webcam-playful-shut-show 1.2s both; }
@keyframes la-webcam-playful-zoom {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  1.67% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: scale(2.6); stroke-width: .77px; animation-timing-function: linear; }
  80% { transform: scale(2.6); stroke-width: .77px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-playful-peek {
  0% { transform: translate(12px, 23px) rotate(0deg); animation-timing-function: linear; }
  11.67% { transform: translate(12px, 23px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translate(12px, 15.8px) rotate(0deg); animation-timing-function: linear; }
  33.33% { transform: translate(12px, 15.8px) rotate(0deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44.17% { transform: translate(12px, 11px) rotate(0deg); animation-timing-function: linear; }
  73.33% { transform: translate(12px, 11px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: translate(12px, 23px) rotate(0deg); }
}
@keyframes la-webcam-playful-cat-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-webcam-playful-cat-eyes-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50.83% { opacity: 0; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; animation-timing-function: steps(1, end); }
  61.67% { opacity: 0; animation-timing-function: steps(1, end); }
  67.5%, 100% { opacity: 1; }
}
@keyframes la-webcam-playful-shut-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; animation-timing-function: steps(1, end); }
  56.67% { opacity: 0; animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; animation-timing-function: steps(1, end); }
  67.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-webcam-playful .la-webcam-playful__lens, .la-webcam-playful .la-webcam-playful__fx-cat-peek, .la-webcam-playful .la-webcam-playful__fx-cat, .la-webcam-playful .la-webcam-playful__fx-cat-eyes, .la-webcam-playful .la-webcam-playful__fx-shut { animation: none !important; } }
`

export function WebcamPlayfulIcon({ size = 24, animate, className, ...props }: WebcamPlayfulIconProps) {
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
      className={`la-webcam-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-webcam-playful-glass-${uid}`}>
          <circle cx="12" cy="10" r="7.3" />
        </clipPath>
        <mask id={`la-webcam-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="-8" y="-8" width="16" height="20">
          <path fill="#fff" stroke="none" d="M-8-8H8v20H-8z" />
          <path className="la-webcam-playful__fx-cat-eyes" stroke="#000" strokeWidth={1.9} d="M-2.2-1v.7M2.2-1v.7" />
          <path className="la-webcam-playful__fx-shut" stroke="#000" strokeWidth={1.1} d="M-3.2-.9q1 1 2 0M1.2-.9q1 1 2 0" />
          <path stroke="#000" strokeWidth={1.1} d="M-1.2 1.6Q-.5 2.3 0 1.5.5 2.3 1.2 1.6" />
        </mask>
      </defs>
      <circle cx="12" cy="10" r="8" />
      <circle className="la-webcam-playful__lens" cx="12" cy="10" r="3" />
      <g clipPath={`url(#la-webcam-playful-glass-${uid})`}>
        <g className="la-webcam-playful__fx-cat">
          <g className="la-webcam-playful__fx-cat-peek">
            <path className="la-webcam-playful__fx-cat-head" mask={`url(#la-webcam-playful-face-${uid})`} fill="currentColor" strokeWidth={.8} d="M-4.7-5.4-2.4-3.9Q0-4.5 2.4-3.9L4.7-5.4Q5.3-2 5-.1 4.7 2.2 3 3.4 5 5.5 5 9H-5Q-5 5.5-3 3.4-4.7 2.2-5-.1-5.3-2-4.7-5.4z" />
          </g>
        </g>
      </g>
      <path d="M7 22h10" />
      <path d="M12 22v-4" />
    </svg>
  )
}

export default WebcamPlayfulIcon
