import type { SVGProps } from 'react'

export interface LanguagesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Translated: the Chinese character is rubbed out and written again stroke by stroke, and as soon as it is there
// the A answers it in the same way, down one leg, down the other and across.
const css = `
.la-languages:hover .la-languages__zh-dot, .la-languages.la-on .la-languages__zh-dot { animation: la-languages-zh-dot 1.05s both; }
.la-languages:hover .la-languages__zh-bar, .la-languages.la-on .la-languages__zh-bar { animation: la-languages-zh-bar 1.05s both; }
.la-languages:hover .la-languages__zh-left, .la-languages.la-on .la-languages__zh-left { animation: la-languages-zh-left 1.05s both; }
.la-languages:hover .la-languages__zh-right, .la-languages.la-on .la-languages__zh-right { animation: la-languages-zh-right 1.05s both; }
.la-languages:hover .la-languages__a-legs, .la-languages.la-on .la-languages__a-legs { animation: la-languages-a-legs 1.05s both; }
.la-languages:hover .la-languages__a-bar, .la-languages.la-on .la-languages__a-bar { animation: la-languages-a-bar 1.05s both; }
@keyframes la-languages-zh-dot {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  5.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  5.81% { opacity: 0; animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18.1%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-languages-zh-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-languages-zh-left {
  0%, 3.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  18.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  18.19% { opacity: 0; animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-languages-zh-right {
  0%, 3.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  16.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  16.29% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  49.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-languages-a-legs {
  0%, 34.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  51.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  51.52% { opacity: 0; animation-timing-function: steps(1, end); }
  56.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  77.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-languages-a-bar {
  0%, 31.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  42.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  42.95% { opacity: 0; animation-timing-function: steps(1, end); }
  76.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  87.62%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-languages .la-languages__zh-dot, .la-languages .la-languages__zh-bar, .la-languages .la-languages__zh-left, .la-languages .la-languages__zh-right, .la-languages .la-languages__a-legs, .la-languages .la-languages__a-bar { animation: none !important; } }
`

export function LanguagesIcon({ size = 24, animate, className, ...props }: LanguagesIconProps) {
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
      className={`la-languages${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-languages__zh-right" pathLength={1} d="m5 8 6 6" />
      <path className="la-languages__zh-left" pathLength={1} d="m4 14 6-6 2-3" />
      <path className="la-languages__zh-bar" pathLength={1} d="M2 5h12" />
      <path className="la-languages__zh-dot" pathLength={1} d="M7 2h1" />
      <path className="la-languages__a-legs" pathLength={1} d="m22 22-5-10-5 10" />
      <path className="la-languages__a-bar" pathLength={1} d="M14 18h6" />
    </svg>
  )
}

export default LanguagesIcon
