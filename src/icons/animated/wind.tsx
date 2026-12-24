import type { SVGProps } from 'react'

export interface WindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blown away: the air empties, then a gust comes tearing in with a leaf tumbling along on the front of it, whirls it round the curl
// and swallows it in the eddy; the other two gusts come whistling in after it.
const css = `
.la-wind .la-wind__fx-leaf { opacity: 0; }
.la-wind .la-wind__fx-leaf { transform-box: view-box; transform-origin: 12px 12px; }
.la-wind:hover .la-wind__mid, .la-wind.la-on .la-wind__mid { animation: la-wind-mid 1.18s both; }
.la-wind:hover .la-wind__top, .la-wind.la-on .la-wind__top { animation: la-wind-top 1.18s both; }
.la-wind:hover .la-wind__low, .la-wind.la-on .la-wind__low { animation: la-wind-low 1.18s both; }
.la-wind:hover .la-wind__fx-leaf, .la-wind.la-on .la-wind__fx-leaf { animation: la-wind-leaf 1.18s both; }
@keyframes la-wind-mid {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.1% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.2% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.6% { opacity: 1;stroke-dasharray: 0.061 60; stroke-dashoffset: -0.989; animation-timing-function: linear; }
  22.2% { opacity: 1;stroke-dasharray: 0.143 60; stroke-dashoffset: -0.907; animation-timing-function: linear; }
  25.8% { opacity: 1;stroke-dasharray: 0.224 60; stroke-dashoffset: -0.826; animation-timing-function: linear; }
  29.4% { opacity: 1;stroke-dasharray: 0.303 60; stroke-dashoffset: -0.747; animation-timing-function: linear; }
  33.1% { opacity: 1;stroke-dasharray: 0.379 60; stroke-dashoffset: -0.671; animation-timing-function: linear; }
  36.7% { opacity: 1;stroke-dasharray: 0.454 60; stroke-dashoffset: -0.596; animation-timing-function: linear; }
  40.3% { opacity: 1;stroke-dasharray: 0.526 60; stroke-dashoffset: -0.524; animation-timing-function: linear; }
  43.9% { opacity: 1;stroke-dasharray: 0.595 60; stroke-dashoffset: -0.455; animation-timing-function: linear; }
  47.5% { opacity: 1;stroke-dasharray: 0.662 60; stroke-dashoffset: -0.388; animation-timing-function: linear; }
  51.1% { opacity: 1;stroke-dasharray: 0.726 60; stroke-dashoffset: -0.324; animation-timing-function: linear; }
  54.7% { opacity: 1;stroke-dasharray: 0.787 60; stroke-dashoffset: -0.263; animation-timing-function: linear; }
  58.3% { opacity: 1;stroke-dasharray: 0.844 60; stroke-dashoffset: -0.206; animation-timing-function: linear; }
  61.9% { opacity: 1;stroke-dasharray: 0.898 60; stroke-dashoffset: -0.152; animation-timing-function: linear; }
  65.5% { opacity: 1;stroke-dasharray: 0.947 60; stroke-dashoffset: -0.103; animation-timing-function: linear; }
  69.1% { opacity: 1;stroke-dasharray: 0.99 60; stroke-dashoffset: -0.06; animation-timing-function: linear; }
  72.7% { opacity: 1;stroke-dasharray: 1.027 60; stroke-dashoffset: -0.023; animation-timing-function: linear; }
  76.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-top {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.4% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  17.8% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  17.9% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  78.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-low {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6.8% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21.2% { opacity: 1;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.3% { opacity: 0;stroke-dasharray: 0.02 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  57.6% { opacity: 1;stroke-dasharray: 0.07 60; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  91.5% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-wind-leaf {
  0% { opacity: 0; transform: translate(-6.6px, -0.4px) rotate(-30deg) scale(0.8); animation-timing-function: steps(1, end); }
  18.6% { opacity: 1; transform: translate(-6.6px, -0.4px) rotate(-30deg) scale(0.8); animation-timing-function: linear; }
  22.2% { opacity: 1; transform: translate(-4.32px, -0.99px) rotate(1.25deg) scale(0.8); animation-timing-function: linear; }
  25.8% { opacity: 1; transform: translate(-2.09px, -1.39px) rotate(32.5deg) scale(0.8); animation-timing-function: linear; }
  29.4% { opacity: 1; transform: translate(0.09px, -1.49px) rotate(63.75deg) scale(0.8); animation-timing-function: linear; }
  33.1% { opacity: 1; transform: translate(2.21px, -1.26px) rotate(95deg) scale(0.8); animation-timing-function: linear; }
  36.7% { opacity: 1; transform: translate(4.27px, -0.76px) rotate(126.25deg) scale(0.8); animation-timing-function: linear; }
  40.3% { opacity: 1; transform: translate(6.47px, -0.71px) rotate(157.5deg) scale(0.77); animation-timing-function: linear; }
  43.9% { opacity: 1; transform: translate(7.89px, -2.53px) rotate(188.75deg) scale(0.71); animation-timing-function: linear; }
  47.5% { opacity: 1; transform: translate(7.51px, -4.43px) rotate(220deg) scale(0.65); animation-timing-function: linear; }
  51.1% { opacity: 1; transform: translate(6.15px, -5.25px) rotate(251.25deg) scale(0.59); animation-timing-function: linear; }
  54.7% { opacity: 1; transform: translate(4.92px, -4.92px) rotate(282.5deg) scale(0.54); animation-timing-function: linear; }
  58.3% { opacity: 1; transform: translate(4.41px, -4.07px) rotate(313.75deg) scale(0.48); animation-timing-function: linear; }
  61.9% { opacity: 1; transform: translate(4.58px, -3.34px) rotate(345deg) scale(0.43); animation-timing-function: linear; }
  65.5% { opacity: 1; transform: translate(5.02px, -3.03px) rotate(376.25deg) scale(0.39); animation-timing-function: linear; }
  69.1% { opacity: 1; transform: translate(5.11px, -3.02px) rotate(407.5deg) scale(0.38); animation-timing-function: linear; }
  72.7% { opacity: 1; transform: translate(5.11px, -3.02px) rotate(438.75deg) scale(0.38); animation-timing-function: linear; }
  76.3% { opacity: 1; transform: translate(5.11px, -3.02px) rotate(470deg) scale(0.38); animation-timing-function: linear; }
  82.2% { opacity: 1; transform: translate(5.5px, -3.5px) rotate(540deg) scale(0.1); animation-timing-function: steps(1, end); }
  82.3% { opacity: 0; transform: translate(5.5px, -3.5px) rotate(540deg) scale(0.1); }
  100% { opacity: 0; transform: translate(5.5px, -3.5px) rotate(540deg) scale(0.1); }
}
@media (prefers-reduced-motion: reduce) { .la-wind .la-wind__mid, .la-wind .la-wind__top, .la-wind .la-wind__low, .la-wind .la-wind__fx-leaf { animation: none !important; } }
`

export function WindIcon({ size = 24, animate, className, ...props }: WindIconProps) {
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
      className={`la-wind${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wind__low" pathLength={1} d="M12.8 19.6A2 2 0 1 0 14 16H2" />
      <path className="la-wind__mid" pathLength={1} d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
      <path className="la-wind__top" pathLength={1} d="M9.8 4.4A2 2 0 1 1 11 8H2" />
      <path className="la-wind__fx-leaf" fill="currentColor" stroke="none" d="M6.9 12.7C8.2 8.8 12.5 7.9 16.6 10.3C15.4 15 11.4 16.5 8.3 13.7L6.9 15A.7.7 0 0 1 6 14Z" />
    </svg>
  )
}

export default WindIcon
