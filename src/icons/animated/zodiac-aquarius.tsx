import type { SVGProps } from 'react'

export interface ZodiacAquariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The water flows: both waves roll to the right by two crests, heaving up and sinking back on the swell, the lower
// one a beat behind. The travelling waves are __fx stand-ins: a longer wave slides along while a dash window slides
// back along it, so the ends stay put and ride up and down the water like the ends of the real line.
const css = `
.la-zodiac-aquarius .la-zodiac-aquarius__fx-wave-a, .la-zodiac-aquarius .la-zodiac-aquarius__fx-wave-b { opacity: 0; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__still, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__still { animation: la-zodiac-aquarius-hide 1200ms steps(1, end) both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-wave-a, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-wave-a { animation: la-zodiac-aquarius-flow-a 1200ms linear both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-wave-b, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-wave-b { animation: la-zodiac-aquarius-flow-b 1200ms linear both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__swell, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__swell { animation: la-zodiac-aquarius-swell 1200ms linear both; }
@keyframes la-zodiac-aquarius-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-aquarius-flow-a {
  0.42%, 0.42% { opacity: 1; transform: none; stroke-dasharray: 31.9 200; stroke-dashoffset: -32.41; animation-timing-function: cubic-bezier(.45,0,.35,1); }
  87.5%, 99.5% { opacity: 1; transform: translateX(14px); stroke-dasharray: 31.9 200; stroke-dashoffset: -10.60; }
  100% { opacity: 0; transform: translateX(14px); }
}
@keyframes la-zodiac-aquarius-flow-b {
  0.42%, 10% { opacity: 1; transform: none; stroke-dasharray: 31.9 200; stroke-dashoffset: -32.41; animation-timing-function: cubic-bezier(.45,0,.35,1); }
  97.5%, 99.5% { opacity: 1; transform: translateX(14px); stroke-dasharray: 31.9 200; stroke-dashoffset: -10.60; }
  100% { opacity: 0; transform: translateX(14px); }
}
@keyframes la-zodiac-aquarius-swell {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  29.25% { transform: translateY(-2.4px); animation-timing-function: ease-in-out; }
  64.35% { transform: translateY(1.8px); animation-timing-function: ease-in-out; }
  97.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aquarius .la-zodiac-aquarius__still, .la-zodiac-aquarius .la-zodiac-aquarius__fx-wave-a, .la-zodiac-aquarius .la-zodiac-aquarius__fx-wave-b, .la-zodiac-aquarius .la-zodiac-aquarius__swell { animation: none !important; } }
`

export function ZodiacAquariusIcon({ size = 24, animate, className, ...props }: ZodiacAquariusIconProps) {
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
      className={`la-zodiac-aquarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-aquarius__swell">
        <path className="la-zodiac-aquarius__still" d="m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10" />
        <path className="la-zodiac-aquarius__fx-wave-a" d="M-18.951 9.716l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0" />
      </g>
      <g className="la-zodiac-aquarius__swell">
        <path className="la-zodiac-aquarius__still" d="m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002" />
        <path className="la-zodiac-aquarius__fx-wave-b" d="M-18.951 17.718l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0" />
      </g>
    </svg>
  )
}

export default ZodiacAquariusIcon
