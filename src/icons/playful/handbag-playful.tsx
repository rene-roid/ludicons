import { type SVGProps, useId } from 'react'

export interface HandbagPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cat is out of the bag: the handle flops down over the front and a cat pops its head out of the top, looks
// left, looks right and blinks; then it ducks back in and the handle is snatched up again.
const css = `
.la-handbag-playful .la-handbag-playful__handle { transform-box: view-box; transform-origin: 12px 11px; }
.la-handbag-playful .la-handbag-playful__fx-cat { opacity: 0; transform: translate(0px, 9px); }
.la-handbag-playful .la-handbag-playful__lids { transform-box: fill-box; transform-origin: center; }
.la-handbag-playful .la-handbag-playful__fx-head { opacity: 0; }
.la-handbag-playful:hover .la-handbag-playful__handle, .la-handbag-playful.la-on .la-handbag-playful__handle { animation: la-handbag-playful-handle 1.3s both; }
.la-handbag-playful:hover .la-handbag-playful__bag, .la-handbag-playful.la-on .la-handbag-playful__bag { animation: la-handbag-playful-hop 1.3s both; }
.la-handbag-playful:hover .la-handbag-playful__fx-cat, .la-handbag-playful.la-on .la-handbag-playful__fx-cat { animation: la-handbag-playful-pop 1.3s both; }
.la-handbag-playful:hover .la-handbag-playful__look, .la-handbag-playful.la-on .la-handbag-playful__look { animation: la-handbag-playful-look 1.3s both; }
.la-handbag-playful:hover .la-handbag-playful__lids, .la-handbag-playful.la-on .la-handbag-playful__lids { animation: la-handbag-playful-blink 1.3s both; }
.la-handbag-playful:hover .la-handbag-playful__fx-head, .la-handbag-playful.la-on .la-handbag-playful__fx-head { animation: la-handbag-playful-head-show 1.3s both; }
@keyframes la-handbag-playful-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.54% { transform: scale(1, -0.8); animation-timing-function: linear; }
  78.46% { transform: scale(1, -0.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: none; }
}
@keyframes la-handbag-playful-hop {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.54% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: none; animation-timing-function: linear; }
  76.92% { transform: none; animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-handbag-playful-pop {
  0% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: linear; }
  14.62% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.69% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.92%, 100% { opacity: 1; transform: translate(0px, 9px); }
}
@keyframes la-handbag-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  30.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { transform: translate(-1px, 0.1px); animation-timing-function: linear; }
  43.08% { transform: translate(-1px, 0.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: translate(1px, 0.1px); animation-timing-function: linear; }
  57.69% { transform: translate(1px, 0.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.31%, 100% { transform: none; }
}
@keyframes la-handbag-playful-blink {
  0% { transform: none; animation-timing-function: linear; }
  53.85% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.69% { transform: scaleY(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.31%, 100% { transform: none; }
}
@keyframes la-handbag-playful-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.77% { opacity: 1; animation-timing-function: steps(1, end); }
  99.23%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-handbag-playful .la-handbag-playful__handle, .la-handbag-playful .la-handbag-playful__bag, .la-handbag-playful .la-handbag-playful__fx-cat, .la-handbag-playful .la-handbag-playful__look, .la-handbag-playful .la-handbag-playful__lids, .la-handbag-playful .la-handbag-playful__fx-head { animation: none !important; } }
`

export function HandbagPlayfulIcon({ size = 24, animate, className, ...props }: HandbagPlayfulIconProps) {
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
      className={`la-handbag-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-handbag-playful-above-${uid}`}>
          <path d="M0-12h24V8H0z" />
        </clipPath>
        <mask id={`la-handbag-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-handbag-playful__look">
            <g className="la-handbag-playful__lids" fill="#000" stroke="none">
              <ellipse cx="9.9" cy="5.2" rx=".95" ry="1.2" />
              <ellipse cx="14.1" cy="5.2" rx=".95" ry="1.2" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-handbag-playful__bag">
        <g clipPath={`url(#la-handbag-playful-above-${uid})`}>
          <g className="la-handbag-playful__fx-cat">
            <path className="la-handbag-playful__fx-head" mask={`url(#la-handbag-playful-eyes-${uid})`} fill="currentColor" strokeWidth={1.6} d="M7.2 10V6.2L6.9 1.8 10 3.3a8 8 0 0 1 4 0l3.1-1.5-.3 4.4V10z" />
          </g>
        </g>
        <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        <path className="la-handbag-playful__handle" d="M8 11V6a4 4 0 0 1 8 0v5" />
      </g>
    </svg>
  )
}

export default HandbagPlayfulIcon
