import { type SVGProps } from 'react'

export interface ArrowDownToDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spring plunger: the arrow coils up, then shoots down and pokes the dot, which squashes flat and rings out ripples like a drop hitting water; the arrow recoils and settles.
const css = `
.la-arrow-down-to-dot__shaft { transform-box: view-box; transform-origin: 12px 2px; }
.la-arrow-down-to-dot__dot { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrow-down-to-dot__fx-ripple { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-arrow-down-to-dot:hover .la-arrow-down-to-dot__shaft, .la-arrow-down-to-dot.la-on .la-arrow-down-to-dot__shaft { animation: la-arrow-down-to-dot-coil 1s both; }
.la-arrow-down-to-dot:hover .la-arrow-down-to-dot__head, .la-arrow-down-to-dot.la-on .la-arrow-down-to-dot__head { animation: la-arrow-down-to-dot-head 1s both; }
.la-arrow-down-to-dot:hover .la-arrow-down-to-dot__dot, .la-arrow-down-to-dot.la-on .la-arrow-down-to-dot__dot { animation: la-arrow-down-to-dot-squash 1s both; }
.la-arrow-down-to-dot:hover .la-arrow-down-to-dot__fx-ripple, .la-arrow-down-to-dot.la-on .la-arrow-down-to-dot__fx-ripple { animation: la-arrow-down-to-dot-ripple 1s ease-out both; }
.la-arrow-down-to-dot:hover .la-arrow-down-to-dot__fx-ripple-2, .la-arrow-down-to-dot.la-on .la-arrow-down-to-dot__fx-ripple-2 { animation-delay: .12s; }
@keyframes la-arrow-down-to-dot-coil {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scaleY(0.75); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  30% { transform: scaleY(1.17); animation-timing-function: ease-out; }
  42% { transform: scaleY(0.92); animation-timing-function: ease-in-out; }
  54% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  66% { transform: scaleY(0.98); animation-timing-function: ease-in-out; }
  78% { transform: scaleY(1.01); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-arrow-down-to-dot-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  30% { transform: translateY(2.38px); animation-timing-function: ease-out; }
  42% { transform: translateY(-1.12px); animation-timing-function: ease-in-out; }
  54% { transform: translateY(0.84px); animation-timing-function: ease-in-out; }
  66% { transform: translateY(-0.28px); animation-timing-function: ease-in-out; }
  78% { transform: translateY(0.14px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-arrow-down-to-dot-squash {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  31%  { transform: scale(1.7, .5); animation-timing-function: ease-out; }
  42%  { transform: scale(.8, 1.25); animation-timing-function: ease-in-out; }
  54%  { transform: scale(1.1, .92); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-arrow-down-to-dot-ripple {
  0%, 30% { opacity: 0; transform: scale(.3); }
  33%  { opacity: 1; transform: scale(.45); }
  70%, 100% { opacity: 0; transform: scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-to-dot .la-arrow-down-to-dot__shaft, .la-arrow-down-to-dot .la-arrow-down-to-dot__head, .la-arrow-down-to-dot .la-arrow-down-to-dot__dot, .la-arrow-down-to-dot .la-arrow-down-to-dot__fx-ripple { animation: none !important; } }
`

export function ArrowDownToDotIcon({ size = 24, animate, className, ...props }: ArrowDownToDotIconProps) {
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
      className={`la-arrow-down-to-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-arrow-down-to-dot__fx-ripple" cx="12" cy="21" rx="4.5" ry="1.4" strokeWidth={1} />
      <ellipse className="la-arrow-down-to-dot__fx-ripple la-arrow-down-to-dot__fx-ripple-2" cx="12" cy="21" rx="4.5" ry="1.4" strokeWidth={1} />
      <path className="la-arrow-down-to-dot__shaft" d="M12 2v14" />
      <path className="la-arrow-down-to-dot__head" d="m19 9-7 7-7-7" />
      <circle className="la-arrow-down-to-dot__dot" cx="12" cy="21" r="1" />
    </svg>
  )
}

export default ArrowDownToDotIcon
