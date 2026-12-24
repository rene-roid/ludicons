import { type SVGProps } from 'react'

export interface TransgenderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke: ink runs from the foot of its cross up the stem and once round
// the ring; its two arrows, drawn in, shoot out as the ink goes by, and the bars strike through.
const css = `
.la-transgender .la-transgender__fx-ink { opacity: 0; }
.la-transgender:hover .la-transgender__fx-ink, .la-transgender.la-on .la-transgender__fx-ink { animation: la-transgender-ink 0.9s both; }
.la-transgender:hover .la-transgender__left, .la-transgender.la-on .la-transgender__left { animation: la-transgender-left 0.9s both; }
.la-transgender:hover .la-transgender__left-head, .la-transgender.la-on .la-transgender__left-head { animation: la-transgender-left-head 0.9s both; }
.la-transgender:hover .la-transgender__right, .la-transgender.la-on .la-transgender__right { animation: la-transgender-right 0.9s both; }
.la-transgender:hover .la-transgender__right-head, .la-transgender.la-on .la-transgender__right-head { animation: la-transgender-right-head 0.9s both; }
.la-transgender:hover .la-transgender__bar, .la-transgender.la-on .la-transgender__bar { animation: la-transgender-bar 0.9s both, la-transgender-weight 0.9s both; }
.la-transgender:hover .la-transgender__cut, .la-transgender.la-on .la-transgender__cut { animation: la-transgender-bar 0.9s both, la-transgender-weight 0.9s both; }
@keyframes la-transgender-ink {
  0% { opacity: 0; stroke-width: 3px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  58.89% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-transgender-left {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 33.33% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.418; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  47.78%, 81.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-transgender-left-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 33.33% { transform: translate(3px, 3px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  47.78%, 81.11% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-transgender-right {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 43.33% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.418; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  57.78%, 81.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-transgender-right-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 43.33% { transform: translate(-3px, 3px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  57.78%, 81.11% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-transgender-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  10.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  60% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72.22%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-transgender-weight {
  0%, 55.56% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  55.67%, 81.11% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-transgender .la-transgender__fx-ink, .la-transgender .la-transgender__left, .la-transgender .la-transgender__left-head, .la-transgender .la-transgender__right, .la-transgender .la-transgender__right-head, .la-transgender .la-transgender__bar, .la-transgender .la-transgender__cut { animation: none !important; } }
`

export function TransgenderIcon({ size = 24, animate, className, ...props }: TransgenderIconProps) {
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
      className={`la-transgender${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 16v6" />
      <path className="la-transgender__bar" pathLength={1} d="M14 20h-4" />
      <path className="la-transgender__right-head" d="M18 2h4v4" />
      <path className="la-transgender__left" pathLength={1} d="m2 2 7.17 7.17" />
      <path className="la-transgender__left-head" d="M2 5.355V2h3.357" />
      <path className="la-transgender__right" pathLength={1} d="m22 2-7.17 7.17" />
      <path className="la-transgender__cut" pathLength={1} d="M8 5 5 8" />
      <circle cx="12" cy="12" r="4" />
      <path className="la-transgender__fx-ink" pathLength={1} d="M12 22v-6a4 4 0 0 1 0-8 4 4 0 0 1 0 8" />
    </svg>
  )
}

export default TransgenderIcon
