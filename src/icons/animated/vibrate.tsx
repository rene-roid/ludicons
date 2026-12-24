import { type SVGProps } from 'react'

export interface VibrateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A silent call: the phone rattles in two short bursts, and with each one the marks beside it draw in and are thrown
// out bold.
const css = `
.la-vibrate .la-vibrate__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-vibrate:hover .la-vibrate__phone, .la-vibrate.la-on .la-vibrate__phone { animation: la-vibrate-phone 1s both; }
.la-vibrate:hover .la-vibrate__left, .la-vibrate.la-on .la-vibrate__left { animation: la-vibrate-left 1s both; }
.la-vibrate:hover .la-vibrate__right, .la-vibrate.la-on .la-vibrate__right { animation: la-vibrate-right 1s both; }
@keyframes la-vibrate-phone {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87%, 100% { transform: none; }
}
@keyframes la-vibrate-left {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translate(1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 34% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { transform: translate(1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61%, 77% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-right {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translate(-1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 34% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { transform: translate(-1.1px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  61%, 77% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-vibrate .la-vibrate__phone, .la-vibrate .la-vibrate__left, .la-vibrate .la-vibrate__right { animation: none !important; } }
`

export function VibrateIcon({ size = 24, animate, className, ...props }: VibrateIconProps) {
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
      className={`la-vibrate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-vibrate__left" d="m2 8 2 2-2 2 2 2-2 2" />
      <path className="la-vibrate__right" d="m22 8-2 2 2 2-2 2 2 2" />
      <rect className="la-vibrate__phone" x="8" y="5" width="8" height="14" rx="2" />
    </svg>
  )
}

export default VibrateIcon
