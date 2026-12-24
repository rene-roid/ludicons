import { type SVGProps } from 'react'

export interface ScaleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighing: the beam tips over to one side, swings to the other, a little less each time, and comes to rest dead
// level, with both pans hanging straight down from its ends.
const css = `
.la-scale .la-scale__beam { transform-box: view-box; transform-origin: 12px 5px; }
.la-scale:hover .la-scale__beam, .la-scale.la-on .la-scale__beam { animation: la-scale-beam 1.1s both; }
.la-scale:hover .la-scale__left, .la-scale.la-on .la-scale__left { animation: la-scale-left 1.1s both; }
.la-scale:hover .la-scale__right, .la-scale.la-on .la-scale__right { animation: la-scale-right 1.1s both; }
@keyframes la-scale-beam {
  0% { transform: none; animation-timing-function: linear; }
  3.82% { transform: rotate(-1.34deg); animation-timing-function: linear; }
  7.64% { transform: rotate(-4.84deg); animation-timing-function: linear; }
  11.45% { transform: rotate(-9.16deg); animation-timing-function: linear; }
  15.27% { transform: rotate(-12.66deg); animation-timing-function: linear; }
  19.09% { transform: rotate(-14deg); animation-timing-function: linear; }
  24% { transform: rotate(-11.61deg); animation-timing-function: linear; }
  28.91% { transform: rotate(-5.36deg); animation-timing-function: linear; }
  33.82% { transform: rotate(2.36deg); animation-timing-function: linear; }
  38.73% { transform: rotate(8.61deg); animation-timing-function: linear; }
  43.64% { transform: rotate(11deg); animation-timing-function: linear; }
  47.82% { transform: rotate(9.33deg); animation-timing-function: linear; }
  52% { transform: rotate(4.95deg); animation-timing-function: linear; }
  56.18% { transform: rotate(-0.45deg); animation-timing-function: linear; }
  60.36% { transform: rotate(-4.83deg); animation-timing-function: linear; }
  64.55% { transform: rotate(-6.5deg); animation-timing-function: linear; }
  68% { transform: rotate(-5.57deg); animation-timing-function: linear; }
  71.45% { transform: rotate(-3.15deg); animation-timing-function: linear; }
  74.91% { transform: rotate(-0.15deg); animation-timing-function: linear; }
  78.36% { transform: rotate(2.27deg); animation-timing-function: linear; }
  81.82% { transform: rotate(3.2deg); animation-timing-function: linear; }
  85.18% { transform: rotate(2.89deg); animation-timing-function: linear; }
  88.55% { transform: rotate(2.09deg); animation-timing-function: linear; }
  91.91% { transform: rotate(1.11deg); animation-timing-function: linear; }
  95.27% { transform: rotate(0.31deg); animation-timing-function: linear; }
  98.64%, 100% { transform: none; }
}
@keyframes la-scale-left {
  0% { transform: none; animation-timing-function: linear; }
  3.82% { transform: translate(0.05px, 0.16px); animation-timing-function: linear; }
  7.64% { transform: translate(0.19px, 0.58px); animation-timing-function: linear; }
  11.45% { transform: translate(0.41px, 1.09px); animation-timing-function: linear; }
  15.27% { transform: translate(0.61px, 1.49px); animation-timing-function: linear; }
  19.09% { transform: translate(0.69px, 1.63px); animation-timing-function: linear; }
  24% { transform: translate(0.55px, 1.37px); animation-timing-function: linear; }
  28.91% { transform: translate(0.22px, 0.65px); animation-timing-function: linear; }
  33.82% { transform: translate(-0.08px, -0.29px); animation-timing-function: linear; }
  38.73% { transform: translate(-0.22px, -1.07px); animation-timing-function: linear; }
  43.64% { transform: translate(-0.25px, -1.37px); animation-timing-function: linear; }
  47.82% { transform: translate(-0.23px, -1.16px); animation-timing-function: linear; }
  52% { transform: translate(-0.15px, -0.61px); animation-timing-function: linear; }
  56.18% { transform: translate(0.02px, 0.06px); animation-timing-function: linear; }
  60.36% { transform: translate(0.19px, 0.58px); animation-timing-function: linear; }
  64.55% { transform: translate(0.27px, 0.78px); animation-timing-function: linear; }
  68% { transform: translate(0.23px, 0.67px); animation-timing-function: linear; }
  71.45% { transform: translate(0.12px, 0.38px); animation-timing-function: linear; }
  74.91% { transform: translate(0.01px, 0.02px); animation-timing-function: linear; }
  78.36% { transform: translate(-0.07px, -0.28px); animation-timing-function: linear; }
  81.82% { transform: translate(-0.1px, -0.39px); animation-timing-function: linear; }
  85.18% { transform: translate(-0.09px, -0.36px); animation-timing-function: linear; }
  88.55% { transform: translate(-0.07px, -0.26px); animation-timing-function: linear; }
  91.91% { transform: translate(-0.04px, -0.14px); animation-timing-function: linear; }
  95.27% { transform: translate(-0.01px, -0.04px); animation-timing-function: linear; }
  98.64%, 100% { transform: none; }
}
@keyframes la-scale-right {
  0% { transform: none; animation-timing-function: linear; }
  3.82% { transform: translate(0.04px, -0.16px); animation-timing-function: linear; }
  7.64% { transform: translate(0.14px, -0.6px); animation-timing-function: linear; }
  11.45% { transform: translate(0.23px, -1.14px); animation-timing-function: linear; }
  15.27% { transform: translate(0.27px, -1.58px); animation-timing-function: linear; }
  19.09% { transform: translate(0.28px, -1.75px); animation-timing-function: linear; }
  24% { transform: translate(0.26px, -1.45px); animation-timing-function: linear; }
  28.91% { transform: translate(0.16px, -0.66px); animation-timing-function: linear; }
  33.82% { transform: translate(-0.09px, 0.29px); animation-timing-function: linear; }
  38.73% { transform: translate(-0.38px, 1.03px); animation-timing-function: linear; }
  43.64% { transform: translate(-0.51px, 1.3px); animation-timing-function: linear; }
  47.82% { transform: translate(-0.42px, 1.11px); animation-timing-function: linear; }
  52% { transform: translate(-0.2px, 0.6px); animation-timing-function: linear; }
  56.18% { transform: translate(0.02px, -0.06px); animation-timing-function: linear; }
  60.36% { transform: translate(0.14px, -0.6px); animation-timing-function: linear; }
  64.55% { transform: translate(0.18px, -0.81px); animation-timing-function: linear; }
  68% { transform: translate(0.16px, -0.69px); animation-timing-function: linear; }
  71.45% { transform: translate(0.1px, -0.39px); animation-timing-function: linear; }
  74.91% { transform: translate(0.01px, -0.02px); animation-timing-function: linear; }
  78.36% { transform: translate(-0.08px, 0.28px); animation-timing-function: linear; }
  81.82% { transform: translate(-0.12px, 0.39px); animation-timing-function: linear; }
  85.18% { transform: translate(-0.11px, 0.35px); animation-timing-function: linear; }
  88.55% { transform: translate(-0.08px, 0.25px); animation-timing-function: linear; }
  91.91% { transform: translate(-0.04px, 0.13px); animation-timing-function: linear; }
  95.27% { transform: translate(-0.01px, 0.04px); animation-timing-function: linear; }
  98.64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scale .la-scale__beam, .la-scale .la-scale__left, .la-scale .la-scale__right { animation: none !important; } }
`

export function ScaleIcon({ size = 24, animate, className, ...props }: ScaleIconProps) {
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
      className={`la-scale${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 3v18" />
      <path className="la-scale__right" d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
      <path className="la-scale__beam" d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
      <path className="la-scale__left" d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
      <path d="M7 21h10" />
    </svg>
  )
}

export default ScaleIcon
