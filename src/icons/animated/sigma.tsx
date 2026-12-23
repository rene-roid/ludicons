import type { SVGProps } from 'react'

export interface SigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: three dots roll into the open side of the sum one after another, and each one that arrives makes the
// ball in its mouth a size bigger; then the total is swallowed whole and the sign takes the push.
const css = `
.la-sigma .la-sigma__fx-dot { opacity: 0; transform-box: view-box; transform-origin: 22px 12px; }
.la-sigma .la-sigma__fx-sum { opacity: 0; transform-box: view-box; transform-origin: 16px 12px; }
.la-sigma:hover .la-sigma__sign, .la-sigma.la-on .la-sigma__sign { animation: la-sigma-sign 1.2s both; }
.la-sigma:hover .la-sigma__fx-dot, .la-sigma.la-on .la-sigma__fx-dot { animation: la-sigma-dot 1.2s both; }
.la-sigma:hover .la-sigma__fx-sum, .la-sigma.la-on .la-sigma__fx-sum { animation: la-sigma-sum 1.2s both; }
@keyframes la-sigma-dot {
  0% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  0.83% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  14.25% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  19.08% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  19.17% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  32.58% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  37.42% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  37.5% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.83% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  50.92% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  55.75% { opacity: 0; transform: translate(0px, 0px) scale(.3); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-sigma-sum {
  0% { opacity: 0; transform: scale(.3); }
  14.08% { opacity: 0; transform: scale(0.3); }
  14.17% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { opacity: 1; transform: scale(0.5); }
  32.42% { opacity: 1; transform: scale(0.5); }
  32.5% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { opacity: 1; transform: scale(0.76); }
  50.75% { opacity: 1; transform: scale(0.76); }
  50.83% { opacity: 1; transform: scale(0.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { opacity: 1; transform: scale(1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { opacity: 1; transform: translate(-4px, 0px) scale(.3); animation-timing-function: steps(1, end); }
  75.08% { opacity: 0; transform: translate(-4px, 0px) scale(.3); }
  100% { opacity: 0; transform: translate(-4px, 0px) scale(.3); }
}
@keyframes la-sigma-sign {
  0% { transform: none; }
  14.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; }
  32.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; }
  50.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { transform: none; }
  73.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.33% { transform: translate(-2.4px, 0px); }
  80% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sigma .la-sigma__sign, .la-sigma .la-sigma__fx-dot, .la-sigma .la-sigma__fx-sum { animation: none !important; } }
`

export function SigmaIcon({ size = 24, animate, className, ...props }: SigmaIconProps) {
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
      className={`la-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-sigma__sign" d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />
      <g className="la-sigma__fx-dot">
        <circle className="la-sigma__fx-dot-ball" cx="22" cy="12" r="1.6" fill="currentColor" stroke="none" />
      </g>
      <circle className="la-sigma__fx-sum" cx="16" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SigmaIcon
