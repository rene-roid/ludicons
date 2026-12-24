import { useId, type SVGProps } from 'react'

export interface LinkHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A web link: the two links clunk together over the pin, and it swells into a solid address bar where www is typed in,
// letter by letter; then it shrinks back into the pin and the links let go.
const css = `
.la-link-horizontal .la-link-horizontal__fx-shut { opacity: 0; }
.la-link-horizontal .la-link-horizontal__fx-w1, .la-link-horizontal .la-link-horizontal__fx-w2, .la-link-horizontal .la-link-horizontal__fx-w3 { opacity: 0; }
.la-link-horizontal:hover .la-link-horizontal__left, .la-link-horizontal.la-on .la-link-horizontal__left { animation: la-link-horizontal-left 1.12s both; }
.la-link-horizontal:hover .la-link-horizontal__right, .la-link-horizontal.la-on .la-link-horizontal__right { animation: la-link-horizontal-right 1.12s both; }
.la-link-horizontal:hover .la-link-horizontal__bar, .la-link-horizontal.la-on .la-link-horizontal__bar { animation: la-link-horizontal-bar 1.12s both; }
.la-link-horizontal:hover .la-link-horizontal__fx-shut, .la-link-horizontal.la-on .la-link-horizontal__fx-shut { animation: la-link-horizontal-fx-shut 1.12s steps(1, end) both; }
.la-link-horizontal:hover .la-link-horizontal__fx-w1, .la-link-horizontal.la-on .la-link-horizontal__fx-w1 { animation: la-link-horizontal-fx-w1 1.12s steps(1, end) both; }
.la-link-horizontal:hover .la-link-horizontal__fx-w2, .la-link-horizontal.la-on .la-link-horizontal__fx-w2 { animation: la-link-horizontal-fx-w2 1.12s steps(1, end) both; }
.la-link-horizontal:hover .la-link-horizontal__fx-w3, .la-link-horizontal.la-on .la-link-horizontal__fx-w3 { animation: la-link-horizontal-fx-w3 1.12s steps(1, end) both; }
@keyframes la-link-horizontal-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.82% { transform: translateX(-0.95px); animation-timing-function: steps(1, end); }
  15.18% { transform: translateX(-0.95px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.21%, 100% { transform: none; }
}
@keyframes la-link-horizontal-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.82% { transform: translateX(0.95px); animation-timing-function: steps(1, end); }
  15.18% { transform: translateX(0.95px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.21%, 100% { transform: none; }
}
@keyframes la-link-horizontal-bar {
  0% { d: path("M8 12H16"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  15.18% { d: path("M8 12H16"); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.21% { d: path("M8 12H16"); stroke-width: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.46% { d: path("M7 12H17"); stroke-width: 12px; animation-timing-function: steps(1, end); }
  75% { d: path("M7 12H17"); stroke-width: 12px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.86%, 100% { d: path("M8 12H16"); stroke-width: 2px; }
}
@keyframes la-link-horizontal-fx-shut {
  0% { opacity: 0; }
  22.77% { opacity: 1; }
  79.46%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-fx-w1 {
  0% { opacity: 0; }
  31.25% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-fx-w2 {
  0% { opacity: 0; }
  38.39% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-fx-w3 {
  0% { opacity: 0; }
  47.32% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal .la-link-horizontal__left, .la-link-horizontal .la-link-horizontal__right, .la-link-horizontal .la-link-horizontal__bar, .la-link-horizontal .la-link-horizontal__fx-shut, .la-link-horizontal .la-link-horizontal__fx-w1, .la-link-horizontal .la-link-horizontal__fx-w2, .la-link-horizontal .la-link-horizontal__fx-w3 { animation: none !important; } }
`

export function LinkHorizontalIcon({ size = 24, animate, className, ...props }: LinkHorizontalIconProps) {
  const id = `la-link-horizontal-${useId().replace(/\W/g, '')}`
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
      className={`la-link-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.4}>
            <path className="la-link-horizontal__fx-w1" d="m5 9.9.8 4.2.8-3 .8 3 .8-4.2" />
            <path className="la-link-horizontal__fx-w2" d="m10.4 9.9.8 4.2.8-3 .8 3 .8-4.2" />
            <path className="la-link-horizontal__fx-w3" d="m15.8 9.9.8 4.2.8-3 .8 3 .8-4.2" />
          </g>
        </mask>
      </defs>
      <path className="la-link-horizontal__left" d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal__right" d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <path className="la-link-horizontal__fx-shut" d="M9 7h6M9 17h6" />
      <g mask={`url(#${id}-text)`}>
        <line className="la-link-horizontal__bar" x1="8" x2="16" y1="12" y2="12" />
      </g>
    </svg>
  )
}

export default LinkHorizontalIcon
