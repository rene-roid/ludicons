import type { SVGProps } from 'react'

export interface FileHeartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A love letter: Cupid's arrow flies in over the page and goes right through the heart, which turns solid and beats twice with
// the arrow in it; then the arrow flies on out of the other side and the heart lets go.
// The arrow comes and goes across the edge of the frame, so the icon lets it show.
const css = `
.la-file-heart-playful { overflow: visible; }
.la-file-heart-playful__heart { transform-box: view-box; transform-origin: 7px 17.6px; }
.la-file-heart-playful__fx-arrow { opacity: 0; }
.la-file-heart-playful:hover .la-file-heart-playful__heart, .la-file-heart-playful.la-on .la-file-heart-playful__heart { animation: la-file-heart-playful-beat 1.15s both; }
.la-file-heart-playful:hover .la-file-heart-playful__face, .la-file-heart-playful.la-on .la-file-heart-playful__face { animation: la-file-heart-playful-ink 1.15s both; }
.la-file-heart-playful:hover .la-file-heart-playful__fx-arrow, .la-file-heart-playful.la-on .la-file-heart-playful__fx-arrow { animation: la-file-heart-playful-fly 1.15s both; }
@keyframes la-file-heart-playful-fly {
  0% { opacity: 0; transform: translate(14.4px, -10.8px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(14.4px, -10.8px); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  17%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  76% { opacity: 1; transform: translate(-12px, 9px); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-12px, 9px); }
}
@keyframes la-file-heart-playful-beat {
  0%, 16% { transform: none; animation-timing-function: steps(1, end); }
  16.1% { transform: translate(-1px, .7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: scale(1.16); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: scale(1.16); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-file-heart-playful-ink {
  0%, 16% { fill: transparent; animation-timing-function: steps(1, end); }
  16.1%, 76% { fill: currentColor; animation-timing-function: linear; }
  82%, 100% { fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-file-heart-playful .la-file-heart-playful__heart, .la-file-heart-playful .la-file-heart-playful__face, .la-file-heart-playful .la-file-heart-playful__fx-arrow { animation: none !important; } }
`

export function FileHeartPlayfulIcon({ size = 24, animate, className, ...props }: FileHeartPlayfulIconProps) {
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
      className={`la-file-heart-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-heart-playful__fx-arrow" fill="currentColor" d="M2.2 21.2L12.92 13.16L14.04 10.32L14.2 12.2L15.96 12.88L12.92 13.16M0.92 22.16L1.7 20.2L3.02 21.96z" />
      <g className="la-file-heart-playful__heart">
        <path className="la-file-heart-playful__face" d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
      </g>
    </svg>
  )
}

export default FileHeartPlayfulIcon
