import { type SVGProps } from 'react'

export interface ZodiacCancerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The crab: the two rings of the sign slide up side by side and become its eyes, the body, legs and claws pop out
// under them; it looks one way, then the other, snapping its claws twice.
const css = `
.la-zodiac-cancer .la-zodiac-cancer__eye-r { transform-box: view-box; transform-origin: 17.5px 14.5px; }
.la-zodiac-cancer .la-zodiac-cancer__eye-l { transform-box: view-box; transform-origin: 6.5px 9.5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-body { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-pupils { opacity: 0; }
.la-zodiac-cancer .la-zodiac-cancer__fx-open { opacity: 0; }
.la-zodiac-cancer .la-zodiac-cancer__fx-shut { opacity: 0; }
.la-zodiac-cancer:hover .la-zodiac-cancer__arcs, .la-zodiac-cancer.la-on .la-zodiac-cancer__arcs { animation: la-zodiac-cancer-hide-arcs 1.2s steps(1, end) both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__eye-r, .la-zodiac-cancer.la-on .la-zodiac-cancer__eye-r { animation: la-zodiac-cancer-eye-r 1.2s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__eye-l, .la-zodiac-cancer.la-on .la-zodiac-cancer__eye-l { animation: la-zodiac-cancer-eye-l 1.2s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-body, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-body { animation: la-zodiac-cancer-body 1.2s both, la-zodiac-cancer-show-body 1.2s steps(1, end) both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-pupils, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-pupils { animation: la-zodiac-cancer-pupils 1.2s both, la-zodiac-cancer-show-pupils 1.2s steps(1, end) both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-open, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-open { animation: la-zodiac-cancer-show-open 1.2s steps(1, end) both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-shut, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-shut { animation: la-zodiac-cancer-show-shut 1.2s steps(1, end) both; }
@keyframes la-zodiac-cancer-hide-arcs {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-cancer-eye-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.33%, 80% { transform: translate(-2.1px, -8.2px) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-zodiac-cancer-eye-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.33%, 80% { transform: translate(2.1px, -3.2px) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-zodiac-cancer-body {
  0%, 10% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5%, 78.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.17%, 100% { transform: scale(.5); }
}
@keyframes la-zodiac-cancer-show-body {
  0% { opacity: 0; }
  10% { opacity: 1; }
  89.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-cancer-pupils {
  0%, 28.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 46.67% { transform: translateX(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55%, 66.67% { transform: translateX(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-zodiac-cancer-show-pupils {
  0% { opacity: 0; }
  19.17% { opacity: 1; }
  79.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-cancer-show-open {
  0% { opacity: 0; }
  10% { opacity: 1; }
  33.33% { opacity: 0; }
  38.33% { opacity: 1; }
  53.33% { opacity: 0; }
  58.33% { opacity: 1; }
  89.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-cancer-show-shut {
  0% { opacity: 0; }
  33.33% { opacity: 1; }
  38.33% { opacity: 0; }
  53.33% { opacity: 1; }
  58.33% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-cancer .la-zodiac-cancer__arcs, .la-zodiac-cancer .la-zodiac-cancer__eye-r, .la-zodiac-cancer .la-zodiac-cancer__eye-l, .la-zodiac-cancer .la-zodiac-cancer__fx-body, .la-zodiac-cancer .la-zodiac-cancer__fx-pupils, .la-zodiac-cancer .la-zodiac-cancer__fx-open, .la-zodiac-cancer .la-zodiac-cancer__fx-shut { animation: none !important; } }
`

export function ZodiacCancerIcon({ size = 24, animate, className, ...props }: ZodiacCancerIconProps) {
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
      className={`la-zodiac-cancer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-cancer__arcs">
        <path d="M21 14.5A9 6.5 0 0 1 5.5 19" />
        <path d="M3 9.5A9 6.5 0 0 1 18.5 5" />
      </g>
      <circle className="la-zodiac-cancer__eye-r" cx="17.5" cy="14.5" r="3.5" />
      <circle className="la-zodiac-cancer__eye-l" cx="6.5" cy="9.5" r="3.5" />
      <path className="la-zodiac-cancer__fx-pupils" fill="currentColor" stroke="none" d="M7.4 6.3a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0zM14.2 6.3a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z" />
      <g className="la-zodiac-cancer__fx-body">
        <path className="la-zodiac-cancer__fx-body-art" fill="currentColor" stroke="none" d="M5.4 15.4a6.6 4.6 0 1 0 13.2 0a6.6 4.6 0 1 0 -13.2 0z" />
        <path className="la-zodiac-cancer__fx-body-art" strokeWidth={1.8} d="M7.4 18.4 5 21.6M10 19.6l-.8 2.6M16.6 18.4l2.4 3.2M14 19.6l.8 2.6M6.4 14.6 4 12.6M17.6 14.6l2.4-2" />
        <path className="la-zodiac-cancer__fx-open" fill="currentColor" stroke="none" d="M3.9 13.4a2.9 2.9 0 0 1-2-5.2l1.5 2.2 1.9-2.6a2.9 2.9 0 0 1-1.4 5.6zM20.1 13.4a2.9 2.9 0 0 0 2-5.2l-1.5 2.2-1.9-2.6a2.9 2.9 0 0 0 1.4 5.6z" />
        <path className="la-zodiac-cancer__fx-shut" fill="currentColor" stroke="none" d="M1.3 10.4a2.4 3 0 1 0 4.8 0a2.4 3 0 1 0 -4.8 0zM17.9 10.4a2.4 3 0 1 0 4.8 0a2.4 3 0 1 0 -4.8 0z" />
      </g>
    </svg>
  )
}

export default ZodiacCancerIcon
