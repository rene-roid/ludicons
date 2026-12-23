import type { SVGProps } from 'react'

export interface PersonWheelchairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pops a wheelie: the figure rocks forward, pushes off and tips the chair back, feet in the air and its arm flung up,
// balances on the big wheel, then comes down again.
// The chair turns about the wheel's own centre (9, 16) and rolls a little as it tips, so the wheel stays on the ground.
const css = `
.la-person-wheelchair .la-person-wheelchair__chair { transform-box: view-box; transform-origin: 9px 16px; }
.la-person-wheelchair .la-person-wheelchair__arm { transform-box: view-box; transform-origin: 9px 11px; }
.la-person-wheelchair:hover .la-person-wheelchair__chair, .la-person-wheelchair.la-on .la-person-wheelchair__chair { animation: la-person-wheelchair-chair 1.1s linear both; }
.la-person-wheelchair:hover .la-person-wheelchair__arm, .la-person-wheelchair.la-on .la-person-wheelchair__arm { animation: la-person-wheelchair-arm 1.1s linear both; }
@keyframes la-person-wheelchair-chair {
  0% { transform: none; }
  2.5% { transform: translate(-.1px, 0px) rotate(.3deg); }
  12.5% { transform: translate(-1.4px, 0px) rotate(4.4deg); }
  15% { transform: translate(-1.58px, 0px) rotate(4.9deg); }
  17.5% { transform: translate(-.97px, 0px) rotate(.2deg); }
  20% { transform: translate(-.14px, 0px) rotate(-6.4deg); }
  22.5% { transform: translate(.48px, 0px) rotate(-11.5deg); }
  25% { transform: translate(.9px, 0px) rotate(-15.4deg); }
  30% { transform: translate(1.32px, 0px) rotate(-20deg); }
  35% { transform: translate(1.4px, 0px) rotate(-21.8deg); }
  40% { transform: translate(1.4px, 0px) rotate(-22deg); }
  60% { transform: translate(1.4px, 0px) rotate(-22deg); }
  65% { transform: translate(1.26px, 0px) rotate(-21deg); }
  70% { transform: translate(.94px, 0px) rotate(-17.2deg); }
  72.5% { transform: translate(.74px, 0px) rotate(-14.2deg); }
  77.5% { transform: translate(.35px, 0px) rotate(-5.6deg); }
  80% { transform: translate(.19px, 0px) rotate(0deg); }
  85% { transform: translate(.01px, 0px) rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-wheelchair-arm {
  0% { transform: none; }
  2.5% { transform: rotate(1.4deg); }
  5% { transform: rotate(5.1deg); }
  12.5% { transform: rotate(19.3deg); }
  15% { transform: rotate(21.8deg); }
  17.5% { transform: rotate(15.1deg); }
  20% { transform: rotate(5.7deg); }
  22.5% { transform: rotate(-1.4deg); }
  25% { transform: rotate(-6.6deg); }
  27.5% { transform: rotate(-10.1deg); }
  32.5% { transform: rotate(-13.4deg); }
  62.5% { transform: rotate(-13.6deg); }
  67.5% { transform: rotate(-10.8deg); }
  80% { transform: rotate(-1deg); }
  85% { transform: rotate(0deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-wheelchair .la-person-wheelchair__chair, .la-person-wheelchair .la-person-wheelchair__arm { animation: none !important; } }
`

export function PersonWheelchairIcon({ size = 24, animate, className, ...props }: PersonWheelchairIconProps) {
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
      className={`la-person-wheelchair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-wheelchair__chair">
        <path d="M5 13a5 5 0 0 0 8 6" />
        <path className="la-person-wheelchair__arm" d="M9 11h4" />
        <path d="M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958.713l1.072 3.574a1 1 0 0 0 .958.713H19" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default PersonWheelchairIcon
