import type { SVGProps } from 'react'

export interface SliceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clean cut: the knife is drawn right back, an apple is tossed up in front of it, and it slashes down through the
// middle: the two halves fly apart and tumble away.
const css = `
.la-slice .la-slice__knife { transform-box: view-box; transform-origin: 20.6px 3.4px; }
.la-slice .la-slice__fx-fruit, .la-slice .la-slice__fx-half-a, .la-slice .la-slice__fx-half-b { opacity: 0; transform-box: view-box; transform-origin: 8px 15.5px; }
.la-slice:hover .la-slice__knife, .la-slice.la-on .la-slice__knife { animation: la-slice-knife 1.05s both; }
.la-slice:hover .la-slice__fx-fruit, .la-slice.la-on .la-slice__fx-fruit { animation: la-slice-fruit 1.05s both; }
.la-slice:hover .la-slice__fx-half-a, .la-slice.la-on .la-slice__fx-half-a { animation: la-slice-half-a 1.05s both; }
.la-slice:hover .la-slice__fx-half-b, .la-slice.la-on .la-slice__fx-half-b { animation: la-slice-half-b 1.05s both; }
@keyframes la-slice-knife {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1% { transform: scale(.45); stroke-width: 3.4; animation-timing-function: linear; }
  30.48% { transform: scale(.4); stroke-width: 3.4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.14%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-slice-fruit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.48% { opacity: 1; transform: translateY(5px) scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.43% { opacity: 1; transform: none; animation-timing-function: linear; }
  35.24% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  35.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-slice-half-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; transform: translate(-1px, -1px) rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.24% { opacity: 1; transform: translate(-1.4px, -7.5px) rotate(-14deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86% { opacity: 1; transform: translate(-3px, -1px) rotate(-60deg) scale(0.2); animation-timing-function: steps(1, end); }
  82.95%, 100% { opacity: 0; transform: none; }
}
@keyframes la-slice-half-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; transform: translate(1px, 1px) rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.24% { opacity: 1; transform: translate(9.6px, 0.6px) rotate(14deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86% { opacity: 1; transform: translate(12px, 5px) rotate(60deg) scale(0.2); animation-timing-function: steps(1, end); }
  82.95%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-slice .la-slice__knife, .la-slice .la-slice__fx-fruit, .la-slice .la-slice__fx-half-a, .la-slice .la-slice__fx-half-b { animation: none !important; } }
`

export function SliceIcon({ size = 24, animate, className, ...props }: SliceIconProps) {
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
      className={`la-slice${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-slice__fx-fruit" fill="currentColor" stroke="none" d="M3.4 15.5a4.6 4.6 0 0 1 9.2 0 4.6 4.6 0 0 1-9.2 0M8 11.4c-.1-2.4 1.3-3.9 3.7-3.9.1 2.3-1.3 3.8-3.7 3.9" />
      <path className="la-slice__fx-half-a" fill="currentColor" stroke="none" d="M4.75 18.75A4.6 4.6 0 0 1 11.25 12.25z" />
      <path className="la-slice__fx-half-b" fill="currentColor" stroke="none" d="M4.75 18.75A4.6 4.6 0 0 0 11.25 12.25z" />
      <path className="la-slice__knife" d="M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" />
    </svg>
  )
}

export default SliceIcon
