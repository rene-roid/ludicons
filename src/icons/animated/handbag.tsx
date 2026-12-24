import { type SVGProps, useId } from 'react'

export interface HandbagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cat is out of the bag: the handle flops down over the front and a cat pops its head out of the top, looks
// left, looks right and blinks; then it ducks back in and the handle is snatched up again.
const css = `
.la-handbag .la-handbag__handle { transform-box: view-box; transform-origin: 12px 11px; }
.la-handbag .la-handbag__fx-cat { opacity: 0; transform: translate(0px, 9px); }
.la-handbag .la-handbag__lids { transform-box: fill-box; transform-origin: center; }
.la-handbag .la-handbag__fx-head { opacity: 0; }
.la-handbag:hover .la-handbag__handle, .la-handbag.la-on .la-handbag__handle { animation: la-handbag-handle 1.3s both; }
.la-handbag:hover .la-handbag__bag, .la-handbag.la-on .la-handbag__bag { animation: la-handbag-hop 1.3s both; }
.la-handbag:hover .la-handbag__fx-cat, .la-handbag.la-on .la-handbag__fx-cat { animation: la-handbag-pop 1.3s both; }
.la-handbag:hover .la-handbag__look, .la-handbag.la-on .la-handbag__look { animation: la-handbag-look 1.3s both; }
.la-handbag:hover .la-handbag__lids, .la-handbag.la-on .la-handbag__lids { animation: la-handbag-blink 1.3s both; }
.la-handbag:hover .la-handbag__fx-head, .la-handbag.la-on .la-handbag__fx-head { animation: la-handbag-head-show 1.3s both; }
@keyframes la-handbag-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.54% { transform: scale(1, -0.8); animation-timing-function: linear; }
  78.46% { transform: scale(1, -0.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: none; }
}
@keyframes la-handbag-hop {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.54% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: none; animation-timing-function: linear; }
  76.92% { transform: none; animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-handbag-pop {
  0% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: linear; }
  14.62% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.69% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.92%, 100% { opacity: 1; transform: translate(0px, 9px); }
}
@keyframes la-handbag-look {
  0% { transform: none; animation-timing-function: linear; }
  30.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { transform: translate(-1px, 0.1px); animation-timing-function: linear; }
  43.08% { transform: translate(-1px, 0.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: translate(1px, 0.1px); animation-timing-function: linear; }
  57.69% { transform: translate(1px, 0.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.31%, 100% { transform: none; }
}
@keyframes la-handbag-blink {
  0% { transform: none; animation-timing-function: linear; }
  53.85% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.69% { transform: scaleY(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.31%, 100% { transform: none; }
}
@keyframes la-handbag-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.77% { opacity: 1; animation-timing-function: steps(1, end); }
  99.23%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-handbag .la-handbag__handle, .la-handbag .la-handbag__bag, .la-handbag .la-handbag__fx-cat, .la-handbag .la-handbag__look, .la-handbag .la-handbag__lids, .la-handbag .la-handbag__fx-head { animation: none !important; } }
`

export function HandbagIcon({ size = 24, animate, className, ...props }: HandbagIconProps) {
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
      className={`la-handbag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-handbag-above-${uid}`}>
          <path d="M0-12h24V8H0z" />
        </clipPath>
        <mask id={`la-handbag-eyes-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-handbag__look">
            <g className="la-handbag__lids" fill="#000" stroke="none">
              <ellipse cx="9.9" cy="5.2" rx=".95" ry="1.2" />
              <ellipse cx="14.1" cy="5.2" rx=".95" ry="1.2" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-handbag__bag">
        <g clipPath={`url(#la-handbag-above-${uid})`}>
          <g className="la-handbag__fx-cat">
            <path className="la-handbag__fx-head" mask={`url(#la-handbag-eyes-${uid})`} fill="currentColor" strokeWidth={1.6} d="M7.2 10V6.2L6.9 1.8 10 3.3a8 8 0 0 1 4 0l3.1-1.5-.3 4.4V10z" />
          </g>
        </g>
        <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        <path className="la-handbag__handle" d="M8 11V6a4 4 0 0 1 8 0v5" />
      </g>
    </svg>
  )
}

export default HandbagIcon
