import type { SVGProps } from 'react'

export interface LayoutGridCirclesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round they go: the four balls wind back a little, then all roll half a turn round the middle like a carousel and
// each one settles into the opposite corner. The balls are identical, so the grid ends as it began.
const css = `
.la-layout-grid-circles:hover .la-layout-grid-circles__ball-a, .la-layout-grid-circles.la-on .la-layout-grid-circles__ball-a { animation: la-layout-grid-circles-ball-a 1s both; }
.la-layout-grid-circles:hover .la-layout-grid-circles__ball-b, .la-layout-grid-circles.la-on .la-layout-grid-circles__ball-b { animation: la-layout-grid-circles-ball-b 1s both; }
.la-layout-grid-circles:hover .la-layout-grid-circles__ball-c, .la-layout-grid-circles.la-on .la-layout-grid-circles__ball-c { animation: la-layout-grid-circles-ball-c 1s both; }
.la-layout-grid-circles:hover .la-layout-grid-circles__ball-d, .la-layout-grid-circles.la-on .la-layout-grid-circles__ball-d { animation: la-layout-grid-circles-ball-d 1s both; }
@keyframes la-layout-grid-circles-ball-a {
  0% { transform: none; }
  4% { transform: translate(.18px, -.21px); }
  8% { transform: translate(.53px, -.7px); }
  12% { transform: translate(.85px, -1.21px); }
  16% { transform: translate(.98px, -1.45px); }
  20% { transform: translate(.94px, -1.36px); }
  24% { transform: translate(.76px, -1.05px); }
  28% { transform: translate(.39px, -.5px); }
  32% { transform: translate(-.32px, .26px); }
  36% { transform: translate(-1.55px, 1.04px); }
  40% { transform: translate(-3.35px, 1.71px); }
  44% { transform: translate(-5.76px, 1.97px); }
  48% { transform: translate(-8.72px, 1.37px); }
  52% { transform: translate(-11.57px, -.75px); }
  56% { transform: translate(-12.76px, -3.56px); }
  60% { transform: translate(-12.97px, -5.97px); }
  64% { transform: translate(-12.66px, -7.85px); }
  68% { transform: translate(-12.16px, -9.19px); }
  72% { transform: translate(-11.67px, -10.09px); }
  76% { transform: translate(-11.29px, -10.64px); }
  80% { transform: translate(-11.07px, -10.92px); }
  84%, 99.9% { transform: translate(-11px, -11px); }
  100% { transform: none; }
}
@keyframes la-layout-grid-circles-ball-b {
  0% { transform: none; }
  4% { transform: translate(-.21px, -.18px); }
  8% { transform: translate(-.7px, -.53px); }
  12% { transform: translate(-1.21px, -.85px); }
  16% { transform: translate(-1.45px, -.98px); }
  20% { transform: translate(-1.36px, -.94px); }
  24% { transform: translate(-1.05px, -.76px); }
  28% { transform: translate(-.5px, -.39px); }
  32% { transform: translate(.26px, .32px); }
  36% { transform: translate(1.04px, 1.55px); }
  40% { transform: translate(1.71px, 3.35px); }
  44% { transform: translate(1.97px, 5.76px); }
  48% { transform: translate(1.37px, 8.72px); }
  52% { transform: translate(-.75px, 11.57px); }
  56% { transform: translate(-3.56px, 12.76px); }
  60% { transform: translate(-5.97px, 12.97px); }
  64% { transform: translate(-7.85px, 12.66px); }
  68% { transform: translate(-9.19px, 12.16px); }
  72% { transform: translate(-10.09px, 11.67px); }
  76% { transform: translate(-10.64px, 11.29px); }
  80% { transform: translate(-10.92px, 11.07px); }
  84%, 99.9% { transform: translate(-11px, 11px); }
  100% { transform: none; }
}
@keyframes la-layout-grid-circles-ball-c {
  0% { transform: none; }
  4% { transform: translate(.21px, .18px); }
  8% { transform: translate(.7px, .53px); }
  12% { transform: translate(1.21px, .85px); }
  16% { transform: translate(1.45px, .98px); }
  20% { transform: translate(1.36px, .94px); }
  24% { transform: translate(1.05px, .76px); }
  28% { transform: translate(.5px, .39px); }
  32% { transform: translate(-.26px, -.32px); }
  36% { transform: translate(-1.04px, -1.55px); }
  40% { transform: translate(-1.71px, -3.35px); }
  44% { transform: translate(-1.97px, -5.76px); }
  48% { transform: translate(-1.37px, -8.72px); }
  52% { transform: translate(.75px, -11.57px); }
  56% { transform: translate(3.56px, -12.76px); }
  60% { transform: translate(5.97px, -12.97px); }
  64% { transform: translate(7.85px, -12.66px); }
  68% { transform: translate(9.19px, -12.16px); }
  72% { transform: translate(10.09px, -11.67px); }
  76% { transform: translate(10.64px, -11.29px); }
  80% { transform: translate(10.92px, -11.07px); }
  84%, 99.9% { transform: translate(11px, -11px); }
  100% { transform: none; }
}
@keyframes la-layout-grid-circles-ball-d {
  0% { transform: none; }
  4% { transform: translate(-.18px, .21px); }
  8% { transform: translate(-.53px, .7px); }
  12% { transform: translate(-.85px, 1.21px); }
  16% { transform: translate(-.98px, 1.45px); }
  20% { transform: translate(-.94px, 1.36px); }
  24% { transform: translate(-.76px, 1.05px); }
  28% { transform: translate(-.39px, .5px); }
  32% { transform: translate(.32px, -.26px); }
  36% { transform: translate(1.55px, -1.04px); }
  40% { transform: translate(3.35px, -1.71px); }
  44% { transform: translate(5.76px, -1.97px); }
  48% { transform: translate(8.72px, -1.37px); }
  52% { transform: translate(11.57px, .75px); }
  56% { transform: translate(12.76px, 3.56px); }
  60% { transform: translate(12.97px, 5.97px); }
  64% { transform: translate(12.66px, 7.85px); }
  68% { transform: translate(12.16px, 9.19px); }
  72% { transform: translate(11.67px, 10.09px); }
  76% { transform: translate(11.29px, 10.64px); }
  80% { transform: translate(11.07px, 10.92px); }
  84%, 99.9% { transform: translate(11px, 11px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid-circles .la-layout-grid-circles__ball-a, .la-layout-grid-circles .la-layout-grid-circles__ball-b, .la-layout-grid-circles .la-layout-grid-circles__ball-c, .la-layout-grid-circles .la-layout-grid-circles__ball-d { animation: none !important; } }
`

export function LayoutGridCirclesIcon({ size = 24, animate, className, ...props }: LayoutGridCirclesIconProps) {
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
      className={`la-layout-grid-circles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-layout-grid-circles__ball-a" cx="17.5" cy="17.5" r="3.5" />
      <circle className="la-layout-grid-circles__ball-b" cx="17.5" cy="6.5" r="3.5" />
      <circle className="la-layout-grid-circles__ball-c" cx="6.5" cy="17.5" r="3.5" />
      <circle className="la-layout-grid-circles__ball-d" cx="6.5" cy="6.5" r="3.5" />
    </svg>
  )
}

export default LayoutGridCirclesIcon
