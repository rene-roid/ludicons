import type { SVGProps } from 'react'

export interface RssIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New post, twice: the dot winds back into its corner and punches forward, and every punch throws a fresh wave
// (__fx) out of the corner that shoves the others along: inner to outer, outer off the feed.
const css = `
.la-rss .la-rss__inner, .la-rss .la-rss__outer, .la-rss .la-rss__fx-new { transform-box: view-box; transform-origin: 4px 20px; }
.la-rss .la-rss__fx-new { opacity: 0; }
.la-rss:hover .la-rss__dot, .la-rss.la-on .la-rss__dot { animation: la-rss-dot 1.02s both; }
.la-rss:hover .la-rss__outer, .la-rss.la-on .la-rss__outer { animation: la-rss-outer 1.02s linear both; }
.la-rss:hover .la-rss__inner, .la-rss.la-on .la-rss__inner { animation: la-rss-inner 1.02s linear both; }
.la-rss:hover .la-rss__fx-new, .la-rss.la-on .la-rss__fx-new { animation: la-rss-new 1.02s linear both; }
@keyframes la-rss-dot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10.98% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.29% { transform: translate(1.2px, -1.2px); animation-timing-function: ease-in-out; }
  46.34% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.1% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  87.8%, 100% { transform: none; }
}
@keyframes la-rss-outer {
  0%, 20.73% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  23.99% { opacity: 1; transform: scale(1.024); stroke-width: 1.953; stroke-dasharray: .72 2; stroke-dashoffset: -.14; }
  27.23% { opacity: 1; transform: scale(1.068); stroke-width: 1.873; stroke-dasharray: .46 2; stroke-dashoffset: -.27; }
  30.49% { opacity: 1; transform: scale(1.125); stroke-width: 1.778; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  30.5%, 42.67% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  42.68%, 58.54% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  61.79% { opacity: 1; transform: scale(1.024); stroke-width: 1.953; stroke-dasharray: .72 2; stroke-dashoffset: -.14; }
  65.04% { opacity: 1; transform: scale(1.068); stroke-width: 1.873; stroke-dasharray: .46 2; stroke-dashoffset: -.27; }
  68.29% { opacity: 1; transform: scale(1.125); stroke-width: 1.778; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  68.3%, 80.48% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  80.49%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-rss-inner {
  0%, 18.29% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  23.17% { opacity: 1; transform: scale(1.302); stroke-width: 1.536; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  28.05% { opacity: 1; transform: scale(1.525); stroke-width: 1.312; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  32.93% { opacity: 1; transform: scale(1.674); stroke-width: 1.195; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  37.8% { opacity: 1; transform: scale(1.755); stroke-width: 1.139; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  42.68% { opacity: 1; transform: scale(1.778); stroke-width: 1.125; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  42.7%, 43.89% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  43.9%, 56.1% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  60.98% { opacity: 1; transform: scale(1.302); stroke-width: 1.536; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  65.85% { opacity: 1; transform: scale(1.525); stroke-width: 1.312; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  70.73% { opacity: 1; transform: scale(1.674); stroke-width: 1.195; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  75.61% { opacity: 1; transform: scale(1.755); stroke-width: 1.139; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  80.49% { opacity: 1; transform: scale(1.778); stroke-width: 1.125; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  80.5%, 81.7% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  81.71%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-rss-new {
  .01%, 18.28% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  18.29% { opacity: 1; transform: scale(.733); stroke-width: 2.727; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  26.83% { opacity: 1; transform: scale(.891); stroke-width: 2.245; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  35.37% { opacity: 1; transform: scale(.976); stroke-width: 2.049; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  43.9% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  43.91%, 56.09% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  56.1% { opacity: 1; transform: scale(.733); stroke-width: 2.727; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  64.63% { opacity: 1; transform: scale(.891); stroke-width: 2.245; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  73.17% { opacity: 1; transform: scale(.976); stroke-width: 2.049; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  81.71% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  81.72%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rss .la-rss__dot, .la-rss .la-rss__outer, .la-rss .la-rss__inner, .la-rss .la-rss__fx-new { animation: none !important; } }
`

export function RssIcon({ size = 24, animate, className, ...props }: RssIconProps) {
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
      className={`la-rss${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-rss__outer" pathLength={1} d="M4 4a16 16 0 0 1 16 16" />
      <path className="la-rss__inner" pathLength={1} d="M4 11a9 9 0 0 1 9 9" />
      <path className="la-rss__fx-new" pathLength={1} d="M4 11a9 9 0 0 1 9 9" />
      <circle className="la-rss__dot" cx="5" cy="19" r="1" />
    </svg>
  )
}

export default RssIcon
