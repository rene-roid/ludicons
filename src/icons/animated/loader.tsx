import type { SVGProps } from 'react'

export interface LoaderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keys on a carousel: a beat runs round the clock twice, plunging one spoke after another toward the middle, fat as it
// is struck and thin once it has passed; the second lap fills them all back in. Round and round without a seam.
const css = `
.la-loader .la-loader__s0 { --x: 0; --y: 1; --n: 0; }
.la-loader .la-loader__s1 { --x: -.707; --y: .707; --n: 1; }
.la-loader .la-loader__s2 { --x: -1; --y: 0; --n: 2; }
.la-loader .la-loader__s3 { --x: -.707; --y: -.707; --n: 3; }
.la-loader .la-loader__s4 { --x: 0; --y: -1; --n: 4; }
.la-loader .la-loader__s5 { --x: .707; --y: -.707; --n: 5; }
.la-loader .la-loader__s6 { --x: 1; --y: 0; --n: 6; }
.la-loader .la-loader__s7 { --x: .707; --y: .707; --n: 7; }
.la-loader:hover .la-loader__spoke, .la-loader.la-on .la-loader__spoke { animation: la-loader-spoke .78s calc(var(--n) * 60ms) both; }
@keyframes la-loader-spoke {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.41% { transform: translate(calc(var(--x) * 1.8px), calc(var(--y) * 1.8px)); stroke-width: 3.3; animation-timing-function: ease-in-out; }
  51.28% { transform: none; stroke-width: 1; animation-timing-function: linear; }
  61.54% { transform: none; stroke-width: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.95% { transform: translate(calc(var(--x) * 1.8px), calc(var(--y) * 1.8px)); stroke-width: 3.3; animation-timing-function: ease-in-out; }
  100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-loader .la-loader__spoke { animation: none !important; } }
`

export function LoaderIcon({ size = 24, animate, className, ...props }: LoaderIconProps) {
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
      className={`la-loader${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-loader__spoke la-loader__s0" d="M12 2v4" />
      <path className="la-loader__spoke la-loader__s1" d="m16.2 7.8 2.9-2.9" />
      <path className="la-loader__spoke la-loader__s2" d="M18 12h4" />
      <path className="la-loader__spoke la-loader__s3" d="m16.2 16.2 2.9 2.9" />
      <path className="la-loader__spoke la-loader__s4" d="M12 18v4" />
      <path className="la-loader__spoke la-loader__s5" d="m4.9 19.1 2.9-2.9" />
      <path className="la-loader__spoke la-loader__s6" d="M2 12h4" />
      <path className="la-loader__spoke la-loader__s7" d="m4.9 4.9 2.9 2.9" />
    </svg>
  )
}

export default LoaderIcon
