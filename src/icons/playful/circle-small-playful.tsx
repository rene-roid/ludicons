import { useId } from 'react'
import type { SVGProps } from 'react'

export interface CircleSmallPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A little planet: a moon comes up from behind it, swings across in front on its tilted orbit and goes down behind it again.
// The moon behind is masked by the planet's disc; the moon in front cuts a gap in the planet's outline.
const css = `
.la-circle-small-playful .la-circle-small-playful__fx-far, .la-circle-small-playful .la-circle-small-playful__fx-near, .la-circle-small-playful .la-circle-small-playful__fx-gap { opacity: 0; }
.la-circle-small-playful:hover .la-circle-small-playful__moon, .la-circle-small-playful.la-on .la-circle-small-playful__moon { animation: la-circle-small-playful-orbit 1.2s both; }
.la-circle-small-playful:hover .la-circle-small-playful__fx-far, .la-circle-small-playful.la-on .la-circle-small-playful__fx-far { animation: la-circle-small-playful-far 1.2s both; }
.la-circle-small-playful:hover .la-circle-small-playful__fx-near, .la-circle-small-playful.la-on .la-circle-small-playful__fx-near { animation: la-circle-small-playful-near 1.2s both; }
.la-circle-small-playful:hover .la-circle-small-playful__fx-gap, .la-circle-small-playful.la-on .la-circle-small-playful__fx-gap { animation: la-circle-small-playful-near 1.2s both; }
@keyframes la-circle-small-playful-orbit {
  0% { transform: translate(4.36px, -4.82px); animation-timing-function: linear; }
  3.6% { transform: translate(5.38px, -4.88px); animation-timing-function: linear; }
  7.1% { transform: translate(6.36px, -4.84px); animation-timing-function: linear; }
  10.7% { transform: translate(7.24px, -4.68px); animation-timing-function: linear; }
  14.3% { transform: translate(7.99px, -4.4px); animation-timing-function: linear; }
  17.9% { transform: translate(8.54px, -3.99px); animation-timing-function: linear; }
  21.4% { transform: translate(8.85px, -3.44px); animation-timing-function: linear; }
  25% { transform: translate(8.89px, -2.76px); animation-timing-function: linear; }
  28.6% { transform: translate(8.64px, -1.98px); animation-timing-function: linear; }
  32.1% { transform: translate(8.07px, -1.1px); animation-timing-function: linear; }
  35.7% { transform: translate(7.2px, -0.18px); animation-timing-function: linear; }
  39.3% { transform: translate(6.05px, 0.77px); animation-timing-function: linear; }
  42.9% { transform: translate(4.65px, 1.7px); animation-timing-function: linear; }
  46.4% { transform: translate(3.06px, 2.57px); animation-timing-function: linear; }
  50% { transform: translate(1.35px, 3.34px); animation-timing-function: linear; }
  53.6% { transform: translate(-0.42px, 3.98px); animation-timing-function: linear; }
  57.1% { transform: translate(-2.17px, 4.46px); animation-timing-function: linear; }
  60.7% { transform: translate(-3.82px, 4.76px); animation-timing-function: linear; }
  64.3% { transform: translate(-5.3px, 4.88px); animation-timing-function: linear; }
  67.9% { transform: translate(-6.57px, 4.81px); animation-timing-function: linear; }
  71.4% { transform: translate(-7.59px, 4.58px); animation-timing-function: linear; }
  75% { transform: translate(-8.32px, 4.19px); animation-timing-function: linear; }
  78.6% { transform: translate(-8.76px, 3.67px); animation-timing-function: linear; }
  82.1% { transform: translate(-8.91px, 3.06px); animation-timing-function: linear; }
  85.7% { transform: translate(-8.8px, 2.38px); animation-timing-function: linear; }
  89.3% { transform: translate(-8.46px, 1.66px); animation-timing-function: linear; }
  92.9% { transform: translate(-7.94px, 0.94px); animation-timing-function: linear; }
  96.4% { transform: translate(-7.26px, 0.23px); animation-timing-function: linear; }
  99.5% { transform: translate(-6.49px, -0.44px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-small-playful-far {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  20.7% { opacity: 0; animation-timing-function: steps(1, end); }
  79.3% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-small-playful-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.7% { opacity: 1; animation-timing-function: steps(1, end); }
  79.3% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-small-playful .la-circle-small-playful__moon, .la-circle-small-playful .la-circle-small-playful__fx-far, .la-circle-small-playful .la-circle-small-playful__fx-near, .la-circle-small-playful .la-circle-small-playful__fx-gap { animation: none !important; } }
`

export function CircleSmallPlayfulIcon({ size = 24, animate, className, ...props }: CircleSmallPlayfulIconProps) {
  const id = `la-circle-small-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-circle-small-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="8.2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-circle-small-playful__moon"><circle className="la-circle-small-playful__fx-gap" cx="12" cy="12" r="3.5" fill="#000" stroke="none" /></g>
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <g className="la-circle-small-playful__moon"><circle className="la-circle-small-playful__fx-far" cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" /></g>
      </g>
      <g mask={`url(#${id}-front)`}>
        <circle cx="12" cy="12" r="6" />
      </g>
      <g className="la-circle-small-playful__moon"><circle className="la-circle-small-playful__fx-near" cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" /></g>
    </svg>
  )
}

export default CircleSmallPlayfulIcon
