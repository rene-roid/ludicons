import { type SVGProps } from 'react'

export interface ArrowUpFromDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launched from the dot: the arrow coils down onto it and shoots back up to full height, and the push rings out from
// the dot in ripples.
const css = `
.la-arrow-up-from-dot .la-arrow-up-from-dot__shaft { transform-box: view-box; transform-origin: 12px 16px; }
.la-arrow-up-from-dot .la-arrow-up-from-dot__dot { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrow-up-from-dot .la-arrow-up-from-dot__fx-ripple { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__arrow, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__arrow { animation: la-arrow-up-from-dot-press .8s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__shaft, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__shaft { animation: la-arrow-up-from-dot-coil .8s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__head, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__head { animation: la-arrow-up-from-dot-head .8s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__dot, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__dot { animation: la-arrow-up-from-dot-squash .8s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-ripple, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-ripple { animation: la-arrow-up-from-dot-ripple .8s ease-out both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-ripple-2, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-ripple-2 { animation-delay: .12s; }
@keyframes la-arrow-up-from-dot-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-coil {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { transform: scaleY(.64); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-squash {
  0%, 15% { transform: none; animation-timing-function: ease-in-out; }
  32%, 38% { transform: scale(1.7, .5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-ripple {
  0%, 37.5% { opacity: 0; transform: scale(.3); }
  41.25% { opacity: 1; transform: scale(.45); }
  87.5%, 100% { opacity: 0; transform: scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-from-dot .la-arrow-up-from-dot__arrow, .la-arrow-up-from-dot .la-arrow-up-from-dot__shaft, .la-arrow-up-from-dot .la-arrow-up-from-dot__head, .la-arrow-up-from-dot .la-arrow-up-from-dot__dot, .la-arrow-up-from-dot .la-arrow-up-from-dot__fx-ripple { animation: none !important; } }
`

export function ArrowUpFromDotIcon({ size = 24, animate, className, ...props }: ArrowUpFromDotIconProps) {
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
      className={`la-arrow-up-from-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-arrow-up-from-dot__fx-ripple" cx="12" cy="21" rx="4.5" ry="1.4" strokeWidth={1} />
      <ellipse className="la-arrow-up-from-dot__fx-ripple la-arrow-up-from-dot__fx-ripple-2" cx="12" cy="21" rx="4.5" ry="1.4" strokeWidth={1} />
      <g className="la-arrow-up-from-dot__arrow">
        <path className="la-arrow-up-from-dot__shaft" d="M12 16V2" />
        <path className="la-arrow-up-from-dot__head" d="m5 9 7-7 7 7" />
      </g>
      <circle className="la-arrow-up-from-dot__dot" cx="12" cy="21" r="1" />
    </svg>
  )
}

export default ArrowUpFromDotIcon
