import type { SVGProps } from 'react'

export interface PersonEllipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the map: the figure is picked up by the head with its legs dangling, carried up out of its spot, let go, and
// lands back in the ellipse on bent knees, arms flung out, while the spot gives under it.
// Being lifted out of the frame is the story, hence overflow: visible. Lucide draws both arms (and both legs) as one path,
// so while it moves they are swapped for exact stand-ins; the originals come back on the last frame.
const css = `
.la-person-ellipse { overflow: visible; }
.la-person-ellipse .la-person-ellipse__fx-limb { opacity: 0; }
.la-person-ellipse .la-person-ellipse__body { transform-box: view-box; transform-origin: 12px 4px; }
.la-person-ellipse .la-person-ellipse__leg-r { transform-box: view-box; transform-origin: 12px 12.077px; }
.la-person-ellipse .la-person-ellipse__shin-r { transform-box: view-box; transform-origin: 13.404px 15.132px; }
.la-person-ellipse .la-person-ellipse__arm-r { transform-box: view-box; transform-origin: 12px 7px; }
.la-person-ellipse .la-person-ellipse__leg-l { transform-box: view-box; transform-origin: 12px 12.077px; }
.la-person-ellipse .la-person-ellipse__shin-l { transform-box: view-box; transform-origin: 10.596px 15.132px; }
.la-person-ellipse .la-person-ellipse__arm-l { transform-box: view-box; transform-origin: 12px 7px; }
.la-person-ellipse:hover .la-person-ellipse__fx-limb, .la-person-ellipse.la-on .la-person-ellipse__fx-limb { animation: la-person-ellipse-show 1.2s both; }
.la-person-ellipse:hover .la-person-ellipse__joined, .la-person-ellipse.la-on .la-person-ellipse__joined { animation: la-person-ellipse-hide 1.2s both; }
.la-person-ellipse:hover .la-person-ellipse__body, .la-person-ellipse.la-on .la-person-ellipse__body { animation: la-person-ellipse-body 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__leg-r, .la-person-ellipse.la-on .la-person-ellipse__leg-r { animation: la-person-ellipse-leg-r 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__shin-r, .la-person-ellipse.la-on .la-person-ellipse__shin-r { animation: la-person-ellipse-shin-r 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__arm-r, .la-person-ellipse.la-on .la-person-ellipse__arm-r { animation: la-person-ellipse-arm-r 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__leg-l, .la-person-ellipse.la-on .la-person-ellipse__leg-l { animation: la-person-ellipse-leg-l 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__shin-l, .la-person-ellipse.la-on .la-person-ellipse__shin-l { animation: la-person-ellipse-shin-l 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__arm-l, .la-person-ellipse.la-on .la-person-ellipse__arm-l { animation: la-person-ellipse-arm-l 1.2s linear both; }
.la-person-ellipse:hover .la-person-ellipse__spot, .la-person-ellipse.la-on .la-person-ellipse__spot { animation: la-person-ellipse-spot 1.2s linear both; }
@keyframes la-person-ellipse-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-ellipse-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-ellipse-body {
  0% { transform: none; }
  2.5% { transform: translate(0px, -.1px) rotate(-.6deg); }
  5% { transform: translate(0px, -.37px) rotate(-2.3deg); }
  7.5% { transform: translate(0px, -.78px) rotate(-4.5deg); }
  12.5% { transform: translate(0px, -1.88px) rotate(-9.3deg); }
  17.5% { transform: translate(0px, -3.12px) rotate(-12deg); }
  20% { transform: translate(0px, -3.7px) rotate(-11deg); }
  22.5% { transform: translate(0px, -4.22px) rotate(-7.6deg); }
  25% { transform: translate(0px, -4.63px) rotate(-2.6deg); }
  27.5% { transform: translate(0px, -4.9px) rotate(2.7deg); }
  30% { transform: translate(0px, -5px) rotate(7.4deg); }
  32.5% { transform: translate(0px, -5px) rotate(10.4deg); }
  35% { transform: translate(0px, -5px) rotate(10.8deg); }
  37.5% { transform: translate(0px, -5px) rotate(8.7deg); }
  45% { transform: translate(0px, -5px) rotate(-2.2deg); }
  47.5% { transform: translate(0px, -4.95px) rotate(-3.9deg); }
  50% { transform: translate(0px, -4.58px) rotate(-3.6deg); }
  52.5% { transform: translate(0px, -3.78px) rotate(-2.3deg); }
  55% { transform: translate(0px, -2.5px) rotate(-.9deg); }
  57.5% { transform: translate(0px, -.72px) rotate(0deg); }
  60% { transform: translate(0px, 1.6px) rotate(0deg); }
  67.5% { transform: translate(0px, 1.58px) rotate(0deg); }
  70% { transform: translate(0px, 1.46px) rotate(0deg); }
  82.5% { transform: translate(0px, .25px) rotate(0deg); }
  85% { transform: translate(0px, .08px) rotate(0deg); }
  87.5% { transform: translate(0px, 0px) rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-leg-r {
  0% { transform: none; }
  2.5% { transform: rotate(7.1deg); }
  7.5% { transform: rotate(11.8deg); }
  12.5% { transform: rotate(12.5deg); }
  20% { transform: rotate(10deg); }
  22.5% { transform: rotate(7.9deg); }
  25% { transform: rotate(2.6deg); }
  32.5% { transform: rotate(-18.1deg); }
  35% { transform: rotate(-21.6deg); }
  37.5% { transform: rotate(-21.3deg); }
  40% { transform: rotate(-17.6deg); }
  45% { transform: rotate(-6.1deg); }
  47.5% { transform: rotate(-1.5deg); }
  52.5% { transform: rotate(2.2deg); }
  55% { transform: rotate(5.1deg); }
  57.5% { transform: rotate(5.9deg); }
  60% { transform: rotate(-37.6deg); }
  67.5% { transform: rotate(-37.3deg); }
  72.5% { transform: rotate(-32deg); }
  77.5% { transform: rotate(-22.5deg); }
  85% { transform: rotate(-4.5deg); }
  87.5% { transform: rotate(-.2deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-shin-r {
  0% { transform: none; }
  2.5% { transform: rotate(-12.3deg); }
  7.5% { transform: rotate(-7.4deg); }
  17.5% { transform: rotate(12.3deg); }
  20% { transform: rotate(14deg); }
  22.5% { transform: rotate(12.2deg); }
  25% { transform: rotate(7.5deg); }
  32.5% { transform: rotate(-10.6deg); }
  35% { transform: rotate(-13.7deg); }
  37.5% { transform: rotate(-13.4deg); }
  40% { transform: rotate(-10.1deg); }
  47.5% { transform: rotate(3.9deg); }
  50% { transform: rotate(5.6deg); }
  52.5% { transform: rotate(2deg); }
  57.5% { transform: rotate(-10.7deg); }
  60% { transform: rotate(68.9deg); }
  67.5% { transform: rotate(68.3deg); }
  70% { transform: rotate(65.3deg); }
  72.5% { transform: rotate(59.9deg); }
  75% { transform: rotate(52.5deg); }
  77.5% { transform: rotate(43.4deg); }
  80% { transform: rotate(32.9deg); }
  85% { transform: rotate(9.2deg); }
  87.5% { transform: rotate(.4deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-arm-r {
  0% { transform: none; }
  2.5% { transform: rotate(-1.3deg); }
  5% { transform: rotate(-4.7deg); }
  12.5% { transform: rotate(-20.5deg); }
  15% { transform: rotate(-25.3deg); }
  17.5% { transform: rotate(-28.7deg); }
  20% { transform: rotate(-30deg); }
  45% { transform: rotate(-30deg); }
  47.5% { transform: rotate(-31.4deg); }
  50% { transform: rotate(-38.3deg); }
  55% { transform: rotate(-57deg); }
  57.5% { transform: rotate(-61.8deg); }
  60% { transform: rotate(-58.6deg); }
  62.5% { transform: rotate(-48.9deg); }
  65% { transform: rotate(-40.9deg); }
  70% { transform: rotate(-37deg); }
  72.5% { transform: rotate(-32.8deg); }
  82.5% { transform: rotate(-9.3deg); }
  85% { transform: rotate(-4.5deg); }
  87.5% { transform: rotate(-1.2deg); }
  90% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-leg-l {
  0% { transform: none; }
  2.5% { transform: rotate(-4.4deg); }
  15% { transform: rotate(17.9deg); }
  17.5% { transform: rotate(20.8deg); }
  20% { transform: rotate(22deg); }
  22.5% { transform: rotate(19.9deg); }
  25% { transform: rotate(14.6deg); }
  32.5% { transform: rotate(-6.1deg); }
  35% { transform: rotate(-9.6deg); }
  37.5% { transform: rotate(-9.3deg); }
  40% { transform: rotate(-5.6deg); }
  45% { transform: rotate(5.9deg); }
  47.5% { transform: rotate(10.5deg); }
  50% { transform: rotate(12.4deg); }
  52.5% { transform: rotate(8.2deg); }
  55% { transform: rotate(-.2deg); }
  57.5% { transform: rotate(-5.5deg); }
  60% { transform: rotate(37.6deg); }
  67.5% { transform: rotate(37.3deg); }
  72.5% { transform: rotate(32deg); }
  77.5% { transform: rotate(22.5deg); }
  85% { transform: rotate(4.5deg); }
  87.5% { transform: rotate(.2deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-shin-l {
  0% { transform: none; }
  2.5% { transform: rotate(12.3deg); }
  10% { transform: rotate(9.9deg); }
  20% { transform: rotate(14deg); }
  22.5% { transform: rotate(12.2deg); }
  25% { transform: rotate(7.5deg); }
  32.5% { transform: rotate(-10.6deg); }
  35% { transform: rotate(-13.7deg); }
  37.5% { transform: rotate(-13.4deg); }
  40% { transform: rotate(-10.1deg); }
  47.5% { transform: rotate(3.9deg); }
  52.5% { transform: rotate(6deg); }
  57.5% { transform: rotate(11deg); }
  60% { transform: rotate(-68.9deg); }
  67.5% { transform: rotate(-68.3deg); }
  70% { transform: rotate(-65.3deg); }
  72.5% { transform: rotate(-59.9deg); }
  75% { transform: rotate(-52.5deg); }
  77.5% { transform: rotate(-43.4deg); }
  80% { transform: rotate(-32.9deg); }
  85% { transform: rotate(-9.2deg); }
  87.5% { transform: rotate(-.4deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-arm-l {
  0% { transform: none; }
  2.5% { transform: rotate(1.3deg); }
  5% { transform: rotate(4.7deg); }
  12.5% { transform: rotate(20.5deg); }
  15% { transform: rotate(25.3deg); }
  17.5% { transform: rotate(28.7deg); }
  20% { transform: rotate(30deg); }
  45% { transform: rotate(30deg); }
  47.5% { transform: rotate(31.4deg); }
  50% { transform: rotate(38.3deg); }
  55% { transform: rotate(57deg); }
  57.5% { transform: rotate(61.8deg); }
  60% { transform: rotate(58.6deg); }
  62.5% { transform: rotate(48.9deg); }
  65% { transform: rotate(40.9deg); }
  70% { transform: rotate(37deg); }
  72.5% { transform: rotate(32.8deg); }
  82.5% { transform: rotate(9.3deg); }
  85% { transform: rotate(4.5deg); }
  87.5% { transform: rotate(1.2deg); }
  90% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-ellipse-spot {
  0% { transform: none; }
  55% { transform: translate(0px, 0px); }
  57.5% { transform: translate(0px, .27px); }
  60% { transform: translate(0px, .94px); }
  62.5% { transform: translate(0px, 1px); }
  70% { transform: translate(0px, .97px); }
  82.5% { transform: translate(0px, .1px); }
  85% { transform: translate(0px, .01px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-ellipse .la-person-ellipse__fx-limb, .la-person-ellipse .la-person-ellipse__joined, .la-person-ellipse .la-person-ellipse__body, .la-person-ellipse .la-person-ellipse__leg-r, .la-person-ellipse .la-person-ellipse__shin-r, .la-person-ellipse .la-person-ellipse__arm-r, .la-person-ellipse .la-person-ellipse__leg-l, .la-person-ellipse .la-person-ellipse__shin-l, .la-person-ellipse .la-person-ellipse__arm-l, .la-person-ellipse .la-person-ellipse__spot { animation: none !important; } }
`

export function PersonEllipseIcon({ size = 24, animate, className, ...props }: PersonEllipseIconProps) {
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
      className={`la-person-ellipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-person-ellipse__spot" d="M6.43 14.678C3.758 15.396 2 16.616 2 18c0 2.21 4.477 4 10 4s10-1.79 10-4c0-1.384-1.758-2.604-4.43-3.322" />
      <g className="la-person-ellipse__body">
        <path d="M12 7v5.077" />
        <circle cx="12" cy="3" r="1" fill="currentColor" />
        <path className="la-person-ellipse__joined" d="m14 18-.097-.679A13.6 13.6 0 0 0 12 12.077a13.6 13.6 0 0 0-1.903 5.244L10 18" />
        <path className="la-person-ellipse__joined" d="M8 11s1.932-4 4-4 4 4 4 4" />
        <g className="la-person-ellipse__leg-r">
          <path className="la-person-ellipse__fx-limb" d="M13.404 15.132A13.6 13.6 0 0 0 12 12.077" />
          <g className="la-person-ellipse__shin-r"><path className="la-person-ellipse__fx-limb" d="M14 18L13.903 17.321A13.6 13.6 0 0 0 13.404 15.132" /></g>
        </g>
        <g className="la-person-ellipse__leg-l">
          <path className="la-person-ellipse__fx-limb" d="M12 12.077A13.6 13.6 0 0 0 10.596 15.132" />
          <g className="la-person-ellipse__shin-l"><path className="la-person-ellipse__fx-limb" d="M10.596 15.132A13.6 13.6 0 0 0 10.097 17.321L10 18" /></g>
        </g>
        <g className="la-person-ellipse__arm-r"><path className="la-person-ellipse__fx-limb" d="M12 7C14.068 7 16 11 16 11" /></g>
        <g className="la-person-ellipse__arm-l"><path className="la-person-ellipse__fx-limb" d="M8 11C8 11 9.932 7 12 7" /></g>
      </g>
    </svg>
  )
}

export default PersonEllipseIcon
