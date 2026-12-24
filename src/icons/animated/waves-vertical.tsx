import { type SVGProps, useId } from 'react'

export interface WavesVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something hot: a full bowl is put down under the waves and they turn out to be the steam curling up off it; it steams
// away for a moment, then the bowl is taken away again.
const css = `
.la-waves-vertical .la-waves-vertical__fx-steam, .la-waves-vertical .la-waves-vertical__fx-steam-mid, .la-waves-vertical .la-waves-vertical__fx-bowl { opacity: 0; }
.la-waves-vertical:hover .la-waves-vertical__line, .la-waves-vertical.la-on .la-waves-vertical__line { animation: la-waves-vertical-line 1.3s both; }
.la-waves-vertical:hover .la-waves-vertical__fx-steam, .la-waves-vertical.la-on .la-waves-vertical__fx-steam { animation: la-waves-vertical-steam 1.3s both; }
.la-waves-vertical:hover .la-waves-vertical__fx-steam-mid, .la-waves-vertical.la-on .la-waves-vertical__fx-steam-mid { animation: la-waves-vertical-steam-mid 1.3s both; }
.la-waves-vertical:hover .la-waves-vertical__fx-bowl, .la-waves-vertical.la-on .la-waves-vertical__fx-bowl { animation: la-waves-vertical-bowl 1.3s both; }
@keyframes la-waves-vertical-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  99.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-vertical-steam {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.6% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.3% { opacity: 1; transform: translateY(-0.1px); stroke-dasharray: 20 300; stroke-dashoffset: -0.1; animation-timing-function: linear; }
  12.1% { opacity: 1; transform: translateY(-0.4px); stroke-dasharray: 19.44 300; stroke-dashoffset: -0.4; animation-timing-function: linear; }
  15.9% { opacity: 1; transform: translateY(-0.88px); stroke-dasharray: 16.44 300; stroke-dashoffset: -0.88; animation-timing-function: linear; }
  19.7% { opacity: 1; transform: translateY(-1.52px); stroke-dasharray: 12.53 300; stroke-dashoffset: -1.52; animation-timing-function: linear; }
  23.5% { opacity: 1; transform: translateY(-2.31px); stroke-dasharray: 9.65 300; stroke-dashoffset: -2.31; animation-timing-function: linear; }
  27.3% { opacity: 1; transform: translateY(-3.21px); stroke-dasharray: 9.2 300; stroke-dashoffset: -3.21; animation-timing-function: linear; }
  31.1% { opacity: 1; transform: translateY(-4.23px); stroke-dasharray: 9.2 300; stroke-dashoffset: -4.23; animation-timing-function: linear; }
  34.9% { opacity: 1; transform: translateY(-5.33px); stroke-dasharray: 9.2 300; stroke-dashoffset: -5.33; animation-timing-function: linear; }
  38.6% { opacity: 1; transform: translateY(-6.51px); stroke-dasharray: 9.2 300; stroke-dashoffset: -6.51; animation-timing-function: linear; }
  42.4% { opacity: 1; transform: translateY(-7.73px); stroke-dasharray: 9.2 300; stroke-dashoffset: -7.73; animation-timing-function: linear; }
  46.2% { opacity: 1; transform: translateY(-8.99px); stroke-dasharray: 9.2 300; stroke-dashoffset: -8.99; animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(-10.26px); stroke-dasharray: 9.2 300; stroke-dashoffset: -10.26; animation-timing-function: linear; }
  53.8% { opacity: 1; transform: translateY(-11.53px); stroke-dasharray: 9.2 300; stroke-dashoffset: -11.53; animation-timing-function: linear; }
  57.6% { opacity: 1; transform: translateY(-12.77px); stroke-dasharray: 9.2 300; stroke-dashoffset: -12.77; animation-timing-function: linear; }
  61.4% { opacity: 1; transform: translateY(-13.98px); stroke-dasharray: 9.2 300; stroke-dashoffset: -13.98; animation-timing-function: linear; }
  65.1% { opacity: 1; transform: translateY(-15.12px); stroke-dasharray: 9.2 300; stroke-dashoffset: -15.12; animation-timing-function: linear; }
  68.9% { opacity: 1; transform: translateY(-16.19px); stroke-dasharray: 9.2 300; stroke-dashoffset: -16.19; animation-timing-function: linear; }
  72.7% { opacity: 1; transform: translateY(-17.17px); stroke-dasharray: 9.42 300; stroke-dashoffset: -17.17; animation-timing-function: linear; }
  76.5% { opacity: 1; transform: translateY(-18.03px); stroke-dasharray: 12.38 300; stroke-dashoffset: -18.03; animation-timing-function: linear; }
  80.3% { opacity: 1; transform: translateY(-18.76px); stroke-dasharray: 16.7 300; stroke-dashoffset: -18.76; animation-timing-function: linear; }
  84.1% { opacity: 1; transform: translateY(-19.33px); stroke-dasharray: 19.73 300; stroke-dashoffset: -19.33; animation-timing-function: linear; }
  87.9% { opacity: 1; transform: translateY(-19.74px); stroke-dasharray: 20 300; stroke-dashoffset: -19.74; animation-timing-function: linear; }
  91.7% { opacity: 1; transform: translateY(-19.96px); stroke-dasharray: 20 300; stroke-dashoffset: -19.96; animation-timing-function: linear; }
  95.4% { opacity: 1; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: linear; }
  99.2% { opacity: 0; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-vertical-steam-mid {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.6% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.3% { opacity: 1; transform: translateY(-0.1px); stroke-dasharray: 20 300; stroke-dashoffset: -0.1; animation-timing-function: linear; }
  12.1% { opacity: 1; transform: translateY(-0.4px); stroke-dasharray: 19.44 300; stroke-dashoffset: -0.4; animation-timing-function: linear; }
  15.9% { opacity: 1; transform: translateY(-0.88px); stroke-dasharray: 16.44 300; stroke-dashoffset: -0.88; animation-timing-function: linear; }
  19.7% { opacity: 1; transform: translateY(-1.52px); stroke-dasharray: 12.53 300; stroke-dashoffset: -1.52; animation-timing-function: linear; }
  23.5% { opacity: 1; transform: translateY(-2.31px); stroke-dasharray: 9.65 300; stroke-dashoffset: -2.31; animation-timing-function: linear; }
  27.3% { opacity: 1; transform: translateY(-3.21px); stroke-dasharray: 8.9 300; stroke-dashoffset: -3.52; animation-timing-function: linear; }
  31.1% { opacity: 1; transform: translateY(-4.23px); stroke-dasharray: 8.34 300; stroke-dashoffset: -5.09; animation-timing-function: linear; }
  34.9% { opacity: 1; transform: translateY(-5.33px); stroke-dasharray: 7.9 300; stroke-dashoffset: -6.63; animation-timing-function: linear; }
  38.6% { opacity: 1; transform: translateY(-6.51px); stroke-dasharray: 7.65 300; stroke-dashoffset: -8.06; animation-timing-function: linear; }
  42.4% { opacity: 1; transform: translateY(-7.73px); stroke-dasharray: 7.61 300; stroke-dashoffset: -9.32; animation-timing-function: linear; }
  46.2% { opacity: 1; transform: translateY(-8.99px); stroke-dasharray: 7.81 300; stroke-dashoffset: -10.38; animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(-10.26px); stroke-dasharray: 8.19 300; stroke-dashoffset: -11.26; animation-timing-function: linear; }
  53.8% { opacity: 1; transform: translateY(-11.53px); stroke-dasharray: 8.73 300; stroke-dashoffset: -12; animation-timing-function: linear; }
  57.6% { opacity: 1; transform: translateY(-12.77px); stroke-dasharray: 9.2 300; stroke-dashoffset: -12.77; animation-timing-function: linear; }
  61.4% { opacity: 1; transform: translateY(-13.98px); stroke-dasharray: 9.2 300; stroke-dashoffset: -13.98; animation-timing-function: linear; }
  65.1% { opacity: 1; transform: translateY(-15.12px); stroke-dasharray: 9.2 300; stroke-dashoffset: -15.12; animation-timing-function: linear; }
  68.9% { opacity: 1; transform: translateY(-16.19px); stroke-dasharray: 9.2 300; stroke-dashoffset: -16.19; animation-timing-function: linear; }
  72.7% { opacity: 1; transform: translateY(-17.17px); stroke-dasharray: 9.42 300; stroke-dashoffset: -17.17; animation-timing-function: linear; }
  76.5% { opacity: 1; transform: translateY(-18.03px); stroke-dasharray: 12.38 300; stroke-dashoffset: -18.03; animation-timing-function: linear; }
  80.3% { opacity: 1; transform: translateY(-18.76px); stroke-dasharray: 16.7 300; stroke-dashoffset: -18.76; animation-timing-function: linear; }
  84.1% { opacity: 1; transform: translateY(-19.33px); stroke-dasharray: 19.73 300; stroke-dashoffset: -19.33; animation-timing-function: linear; }
  87.9% { opacity: 1; transform: translateY(-19.74px); stroke-dasharray: 20 300; stroke-dashoffset: -19.74; animation-timing-function: linear; }
  91.7% { opacity: 1; transform: translateY(-19.96px); stroke-dasharray: 20 300; stroke-dashoffset: -19.96; animation-timing-function: linear; }
  95.4% { opacity: 1; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: linear; }
  99.2% { opacity: 0; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateY(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-vertical-bowl {
  0% { opacity: 0; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.3% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  85.4% { opacity: 0; transform: translate(0px, 12px); }
  100% { opacity: 0; transform: translate(0px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-waves-vertical .la-waves-vertical__line, .la-waves-vertical .la-waves-vertical__fx-steam, .la-waves-vertical .la-waves-vertical__fx-steam-mid, .la-waves-vertical .la-waves-vertical__fx-bowl { animation: none !important; } }
`

export function WavesVerticalIcon({ size = 24, animate, className, ...props }: WavesVerticalIconProps) {
  const id = `la-waves-vertical-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-waves-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect width="24" height="24" />
        </clipPath>
      </defs>
      <path className="la-waves-vertical__line" d="M12 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__line" d="M19 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__line" d="M5 2q2 2.5 0 5t0 5 0 5 0 5" />
      <path className="la-waves-vertical__fx-steam" pathLength={40} d="M5 2q2 2.5 0 5t0 5t0 5t0 5t0 5t0 5t0 5t0 5" />
      <path className="la-waves-vertical__fx-steam-mid" pathLength={40} d="M12 2q2 2.5 0 5t0 5t0 5t0 5t0 5t0 5t0 5t0 5" />
      <path className="la-waves-vertical__fx-steam" pathLength={40} d="M19 2q2 2.5 0 5t0 5t0 5t0 5t0 5t0 5t0 5t0 5" />
      <g clipPath={`url(#${id}-frame)`}>
        <path className="la-waves-vertical__fx-bowl" fill="currentColor" stroke="none" d="M2 13.8h20a1 1 0 0 1 1 1c0 3.3-2 6-5.2 7.2v.4a1 1 0 0 1-1 1H7.2a1 1 0 0 1-1-1V22C3 20.8 1 18.1 1 14.8a1 1 0 0 1 1-1z" />
      </g>
    </svg>
  )
}

export default WavesVerticalIcon
