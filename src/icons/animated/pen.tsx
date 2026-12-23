import type { SVGProps } from 'react'

export interface PenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signs its name: the pen is picked up, writes a tall wave that calms down into a flourish, rolling upright in the
// hand as it crosses the page with its nib riding the ink all the way; the ink then dries off along its line and the pen
// swings back to its place.
const css = `
.la-pen .la-pen__pen { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pen .la-pen__fx-ink { opacity: 0; }
.la-pen:hover .la-pen__pen, .la-pen.la-on .la-pen__pen { animation: la-pen-write 1.15s both; }
.la-pen:hover .la-pen__fx-ink, .la-pen.la-on .la-pen__fx-ink { animation: la-pen-ink 1.15s both; }
@keyframes la-pen-write {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.5% { transform: translate(0.22px, -0.07px) rotate(-0.3deg) scale(0.968); stroke-width: 2.07px; animation-timing-function: linear; }
  7% { transform: translate(0.7px, -0.23px) rotate(-1deg) scale(0.897); stroke-width: 2.23px; animation-timing-function: linear; }
  10.5% { transform: translate(1.18px, -0.39px) rotate(-1.7deg) scale(0.825); stroke-width: 2.42px; animation-timing-function: linear; }
  14% { transform: translate(1.4px, -0.46px) rotate(-2deg) scale(0.793); stroke-width: 2.52px; animation-timing-function: linear; }
  16.1% { transform: translate(2.06px, -1.1px) rotate(-3.7deg) scale(0.78); stroke-width: 2.56px; animation-timing-function: linear; }
  18.2% { transform: translate(2.44px, -1.86px) rotate(-4.7deg) scale(0.773); stroke-width: 2.59px; animation-timing-function: linear; }
  20.3% { transform: translate(2.82px, -2.68px) rotate(-5.7deg) scale(0.767); stroke-width: 2.61px; animation-timing-function: linear; }
  22.4% { transform: translate(3.26px, -3.48px) rotate(-6.9deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  24.5% { transform: translate(3.95px, -3.91px) rotate(-8.7deg) scale(0.75); stroke-width: 2.67px; animation-timing-function: linear; }
  26.6% { transform: translate(4.58px, -3.3px) rotate(-10.3deg) scale(0.742); stroke-width: 2.7px; animation-timing-function: linear; }
  28.7% { transform: translate(5.02px, -2.5px) rotate(-11.5deg) scale(0.737); stroke-width: 2.71px; animation-timing-function: linear; }
  30.8% { transform: translate(5.43px, -1.73px) rotate(-12.6deg) scale(0.732); stroke-width: 2.73px; animation-timing-function: linear; }
  32.9% { transform: translate(5.97px, -0.99px) rotate(-14deg) scale(0.727); stroke-width: 2.75px; animation-timing-function: linear; }
  35% { transform: translate(6.76px, -0.91px) rotate(-16deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  37.1% { transform: translate(7.38px, -1.6px) rotate(-17.7deg) scale(0.716); stroke-width: 2.79px; animation-timing-function: linear; }
  39.2% { transform: translate(7.89px, -2.29px) rotate(-19deg) scale(0.713); stroke-width: 2.81px; animation-timing-function: linear; }
  41.3% { transform: translate(8.55px, -2.89px) rotate(-20.7deg) scale(0.71); stroke-width: 2.82px; animation-timing-function: linear; }
  43.4% { transform: translate(9.4px, -2.71px) rotate(-23deg) scale(0.707); stroke-width: 2.83px; animation-timing-function: linear; }
  45.5% { transform: translate(10.03px, -2.07px) rotate(-24.6deg) scale(0.706); stroke-width: 2.83px; animation-timing-function: linear; }
  47.6% { transform: translate(10.66px, -1.46px) rotate(-26.3deg) scale(0.705); stroke-width: 2.84px; animation-timing-function: linear; }
  49.7% { transform: translate(11.48px, -1.19px) rotate(-28.4deg) scale(0.706); stroke-width: 2.83px; animation-timing-function: linear; }
  51.8% { transform: translate(12.33px, -1.49px) rotate(-30.6deg) scale(0.708); stroke-width: 2.83px; animation-timing-function: linear; }
  53.9% { transform: translate(13.18px, -1.75px) rotate(-32.9deg) scale(0.712); stroke-width: 2.81px; animation-timing-function: linear; }
  56%, 62% { transform: translate(14px, -1.5px) rotate(-35deg) scale(0.722); stroke-width: 2.77px; animation-timing-function: linear; }
  66.29% { transform: translate(13.22px, -1.42px) rotate(-33.1deg) scale(0.729); stroke-width: 2.74px; animation-timing-function: linear; }
  70.57% { transform: translate(11.22px, -1.2px) rotate(-28.1deg) scale(0.752); stroke-width: 2.66px; animation-timing-function: linear; }
  74.86% { transform: translate(8.49px, -0.91px) rotate(-21.2deg) scale(0.795); stroke-width: 2.52px; animation-timing-function: linear; }
  79.14% { transform: translate(5.51px, -0.59px) rotate(-13.8deg) scale(0.857); stroke-width: 2.33px; animation-timing-function: linear; }
  83.43% { transform: translate(2.78px, -0.3px) rotate(-6.9deg) scale(0.935); stroke-width: 2.14px; animation-timing-function: linear; }
  87.71% { transform: translate(0.78px, -0.08px) rotate(-1.9deg) scale(0.985); stroke-width: 2.03px; animation-timing-function: linear; }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pen-ink {
  0%, 13.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  56%, 62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.86; }
  74.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-pen .la-pen__pen, .la-pen .la-pen__fx-ink { animation: none !important; } }
`

export function PenIcon({ size = 24, animate, className, ...props }: PenIconProps) {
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
      className={`la-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pen__fx-ink" pathLength={1} d="M4 20.94C4.11 20.84 4.42 20.66 4.63 20.35C4.84 20.04 5.05 19.47 5.26 19.06C5.47 18.65 5.68 18.14 5.89 17.87C6.1 17.61 6.31 17.45 6.52 17.48C6.73 17.51 6.94 17.77 7.15 18.06C7.36 18.34 7.57 18.84 7.78 19.2C7.99 19.57 8.2 20.01 8.41 20.24C8.62 20.47 8.83 20.62 9.04 20.61C9.25 20.6 9.46 20.41 9.67 20.2C9.88 19.99 10.09 19.62 10.3 19.36C10.51 19.1 10.72 18.79 10.93 18.64C11.14 18.49 11.35 18.43 11.56 18.46C11.77 18.5 11.98 18.68 12.19 18.86C12.4 19.04 12.61 19.33 12.82 19.53C13.03 19.73 13.24 19.95 13.45 20.07C13.66 20.18 13.87 20.22 14.08 20.21C14.29 20.2 14.5 20.09 14.71 20.01C14.92 19.93 15.13 19.8 15.34 19.74C15.55 19.68 15.76 19.63 15.97 19.66C16.18 19.68 16.5 19.86 16.6 19.9" />
      <path className="la-pen__pen" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    </svg>
  )
}

export default PenIcon
