import { useId, type SVGProps } from 'react'

export interface FileDigitPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The countdown: the numbers jump to three, two, one, zero, and the fireworks go off over the page; then the counter rolls
// on to one again.
const css = `
.la-file-digit-playful__fx-three, .la-file-digit-playful__fx-two, .la-file-digit-playful__fx-nil, .la-file-digit-playful__fx-ray-a, .la-file-digit-playful__fx-ray-b { opacity: 0; }
.la-file-digit-playful:hover .la-file-digit-playful__digits, .la-file-digit-playful.la-on .la-file-digit-playful__digits { animation: la-file-digit-playful-tick 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__one, .la-file-digit-playful.la-on .la-file-digit-playful__one { animation: la-file-digit-playful-one 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__fx-three, .la-file-digit-playful.la-on .la-file-digit-playful__fx-three { animation: la-file-digit-playful-three 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__fx-two, .la-file-digit-playful.la-on .la-file-digit-playful__fx-two { animation: la-file-digit-playful-two 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__fx-nil, .la-file-digit-playful.la-on .la-file-digit-playful__fx-nil { animation: la-file-digit-playful-nil 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__fx-ray-a, .la-file-digit-playful.la-on .la-file-digit-playful__fx-ray-a { animation: la-file-digit-playful-burst-a 1.2s both; }
.la-file-digit-playful:hover .la-file-digit-playful__fx-ray-b, .la-file-digit-playful.la-on .la-file-digit-playful__fx-ray-b { animation: la-file-digit-playful-burst-b 1.2s both; }
@keyframes la-file-digit-playful-tick {
  0% { transform: none; animation-timing-function: steps(1, end); }
  6% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { transform: none; animation-timing-function: steps(1, end); }
  34% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 100% { transform: none; }
}
@keyframes la-file-digit-playful-one {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  6% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  48% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-digit-playful-three {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-digit-playful-two {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-digit-playful-nil {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5% { opacity: 1; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  97.58%, 100% { opacity: 0; transform: translateY(-9px); }
}
@keyframes la-file-digit-playful-burst-a {
  0% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  49% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  73.17% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; stroke-width: 0px; animation-timing-function: steps(1, end); }
  73.25%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; stroke-width: 0px; }
}
@keyframes la-file-digit-playful-burst-b {
  0% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84.17% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; stroke-width: 0px; animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -0.85; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-file-digit-playful .la-file-digit-playful__digits, .la-file-digit-playful .la-file-digit-playful__one, .la-file-digit-playful .la-file-digit-playful__fx-three, .la-file-digit-playful .la-file-digit-playful__fx-two, .la-file-digit-playful .la-file-digit-playful__fx-nil, .la-file-digit-playful .la-file-digit-playful__fx-ray-a, .la-file-digit-playful .la-file-digit-playful__fx-ray-b { animation: none !important; } }
`

export function FileDigitPlayfulIcon({ size = 24, animate, className, ...props }: FileDigitPlayfulIconProps) {
  const windowId = `la-file-digit-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-file-digit-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={windowId}><path d="M8.5 14.9h7v8.2h-7z" /></clipPath>
      </defs>
      <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-digit-playful__digits">
        <rect x="2" y="16" width="4" height="6" rx="2" />
        <g clipPath={`url(#${windowId})`}>
        <g className="la-file-digit-playful__one">
          <path d="M10 16h2v6" />
          <path d="M10 22h4" />
        </g>
        <path className="la-file-digit-playful__fx-three" d="M10 16h2.4a1.5 1.5 0 0 1 0 3H11.4h1a1.5 1.5 0 0 1 0 3H10" />
        <path className="la-file-digit-playful__fx-two" d="M10 17.4c.2-.9 1-1.4 2-1.4 1.2 0 2 .7 2 1.7 0 1.7-4 2.3-4 4.3h4" />
        <rect className="la-file-digit-playful__fx-nil" x="10" y="16" width="4" height="6" rx="2" />
        </g>
      </g>
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M9 6.7L9 5.1" />
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M10.82 7.75L12.2 6.95" />
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M10.82 9.85L12.2 10.65" />
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M9 10.9L9 12.5" />
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M7.18 9.85L5.8 10.65" />
      <path className="la-file-digit-playful__fx-ray-a" pathLength={1} d="M7.18 7.75L5.8 6.95" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M16.4 11.21L16.9 10.35" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M17.2 12.6L18.2 12.6" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M16.4 13.99L16.9 14.85" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M14.8 13.99L14.3 14.85" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M14 12.6L13 12.6" />
      <path className="la-file-digit-playful__fx-ray-b" pathLength={1} d="M14.8 11.21L14.3 10.35" />
    </svg>
  )
}

export default FileDigitPlayfulIcon
