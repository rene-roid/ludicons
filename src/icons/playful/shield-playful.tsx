import { useId, type SVGProps } from 'react'

export interface ShieldPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under fire: a cannonball hits the shield from the left and bounces off, then another from the right. Each hit sends
// a ripple of force across the face and jolts the shield.
const css = `
.la-shield-playful { overflow: visible; }
.la-shield-playful .la-shield-playful__fx-ball-a { opacity: 0; }
.la-shield-playful .la-shield-playful__fx-ball-b { opacity: 0; }
.la-shield-playful .la-shield-playful__fx-wave-a { opacity: 0; transform-box: view-box; transform-origin: 4px 10px; }
.la-shield-playful .la-shield-playful__fx-wave-b { opacity: 0; transform-box: view-box; transform-origin: 20px 9px; }
.la-shield-playful:hover .la-shield-playful__guard, .la-shield-playful.la-on .la-shield-playful__guard { animation: la-shield-playful-guard 1.1s both; }
.la-shield-playful:hover .la-shield-playful__fx-ball-a, .la-shield-playful.la-on .la-shield-playful__fx-ball-a { animation: la-shield-playful-fx-ball-a 1.1s both; }
.la-shield-playful:hover .la-shield-playful__fx-ball-b, .la-shield-playful.la-on .la-shield-playful__fx-ball-b { animation: la-shield-playful-fx-ball-b 1.1s both; }
.la-shield-playful:hover .la-shield-playful__fx-wave-a, .la-shield-playful.la-on .la-shield-playful__fx-wave-a { animation: la-shield-playful-fx-wave-a 1.1s both; }
.la-shield-playful:hover .la-shield-playful__fx-wave-b, .la-shield-playful.la-on .la-shield-playful__fx-wave-b { animation: la-shield-playful-fx-wave-b 1.1s both; }
@keyframes la-shield-playful-guard {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: translate(1px, 0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 51.9% { transform: none; animation-timing-function: steps(1, end); }
  52% { transform: translate(-1px, 0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-shield-playful-fx-ball-a {
  0% { opacity: 0; transform: translate(-9px, -7px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(-9px, -7px); animation-timing-function: cubic-bezier(.4, 0, .9, .8); }
  20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.1, .5, .6, 1); }
  31% { opacity: 1; transform: translate(-4.5px, 0); animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  42% { opacity: 1; transform: translate(-7.5px, 10px); animation-timing-function: steps(1, end); }
  42.1%, 100% { opacity: 0; transform: translate(-7.5px, 10px); }
}
@keyframes la-shield-playful-fx-ball-b {
  0% { opacity: 0; transform: translate(9px, -7px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(9px, -7px); animation-timing-function: cubic-bezier(.4, 0, .9, .8); }
  52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.1, .5, .6, 1); }
  64% { opacity: 1; transform: translate(4.5px, 0); animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  78% { opacity: 1; transform: translate(7.5px, 10px); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: translate(7.5px, 10px); }
}
@keyframes la-shield-playful-fx-wave-a {
  0% { opacity: 0; transform: scale(3.4); stroke-width: .588; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(3.4); stroke-width: .588; animation-timing-function: linear; }
  23.25% { opacity: 1; transform: scale(5.248); stroke-width: .345; animation-timing-function: linear; }
  26.5% { opacity: 1; transform: scale(6.92); stroke-width: .235; animation-timing-function: linear; }
  29.75% { opacity: 1; transform: scale(8.407); stroke-width: .171; animation-timing-function: linear; }
  33% { opacity: 1; transform: scale(9.699); stroke-width: .129; animation-timing-function: linear; }
  36.25% { opacity: 1; transform: scale(10.783); stroke-width: .099; animation-timing-function: linear; }
  39.5% { opacity: 1; transform: scale(11.638); stroke-width: .075; animation-timing-function: linear; }
  42.75% { opacity: 1; transform: scale(12.235); stroke-width: .056; animation-timing-function: linear; }
  46% { opacity: 1; transform: scale(12.5); stroke-width: .04; animation-timing-function: steps(1, end); }
  46.1%, 100% { opacity: 0; transform: scale(12.5); stroke-width: .04; }
}
@keyframes la-shield-playful-fx-wave-b {
  0% { opacity: 0; transform: scale(3.4); stroke-width: .588; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: scale(3.4); stroke-width: .588; animation-timing-function: linear; }
  55.5% { opacity: 1; transform: scale(5.248); stroke-width: .345; animation-timing-function: linear; }
  59% { opacity: 1; transform: scale(6.92); stroke-width: .235; animation-timing-function: linear; }
  62.5% { opacity: 1; transform: scale(8.407); stroke-width: .171; animation-timing-function: linear; }
  66% { opacity: 1; transform: scale(9.699); stroke-width: .129; animation-timing-function: linear; }
  69.5% { opacity: 1; transform: scale(10.783); stroke-width: .099; animation-timing-function: linear; }
  73% { opacity: 1; transform: scale(11.638); stroke-width: .075; animation-timing-function: linear; }
  76.5% { opacity: 1; transform: scale(12.235); stroke-width: .056; animation-timing-function: linear; }
  80% { opacity: 1; transform: scale(12.5); stroke-width: .04; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: scale(12.5); stroke-width: .04; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-playful .la-shield-playful__guard, .la-shield-playful .la-shield-playful__fx-ball-a, .la-shield-playful .la-shield-playful__fx-ball-b, .la-shield-playful .la-shield-playful__fx-wave-a, .la-shield-playful .la-shield-playful__fx-wave-b { animation: none !important; } }
`

export function ShieldPlayfulIcon({ size = 24, animate, className, ...props }: ShieldPlayfulIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-playful-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <g className="la-shield-playful__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g clipPath={`url(#la-shield-playful-clip-${id})`}>
          <circle className="la-shield-playful__fx-wave-a" cx="4" cy="10" r="1" />
          <circle className="la-shield-playful__fx-wave-b" cx="20" cy="9" r="1" />
        </g>
      </g>
      <circle className="la-shield-playful__fx-ball-a" cx=".6" cy="10" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-shield-playful__fx-ball-b" cx="23.4" cy="9" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ShieldPlayfulIcon
