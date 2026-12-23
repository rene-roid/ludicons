import type { SVGProps } from 'react'

export interface PersonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Says hello: the figure leans back from the hips, throws one arm up and waves the forearm side to side, then lowers it.
// Lucide draws both arms as one path, so while they move they are swapped for exact stand-ins split at the shoulder and
// elbows; the original comes back on the last frame. The legs stay planted.
const css = `
.la-person .la-person__fx-limb { opacity: 0; }
.la-person .la-person__body { transform-box: view-box; transform-origin: 12px 14px; }
.la-person .la-person__arm-r { transform-box: view-box; transform-origin: 12px 8px; }
.la-person .la-person__hand-r { transform-box: view-box; transform-origin: 15.001px 9.905px; }
.la-person .la-person__arm-l { transform-box: view-box; transform-origin: 12px 8px; }
.la-person:hover .la-person__fx-limb, .la-person.la-on .la-person__fx-limb { animation: la-person-show 1.2s both; }
.la-person:hover .la-person__joined, .la-person.la-on .la-person__joined { animation: la-person-hide 1.2s both; }
.la-person:hover .la-person__body, .la-person.la-on .la-person__body { animation: la-person-body 1.2s linear both; }
.la-person:hover .la-person__arm-r, .la-person.la-on .la-person__arm-r { animation: la-person-arm-r 1.2s linear both; }
.la-person:hover .la-person__hand-r, .la-person.la-on .la-person__hand-r { animation: la-person-hand-r 1.2s linear both; }
.la-person:hover .la-person__arm-l, .la-person.la-on .la-person__arm-l { animation: la-person-arm-l 1.2s linear both; }
@keyframes la-person-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-body {
  0% { transform: none; }
  20% { transform: rotate(-5deg); }
  72.5% { transform: rotate(-5deg); }
  90% { transform: rotate(-.6deg); }
  100% { transform: none; }
}
@keyframes la-person-arm-r {
  0% { transform: none; }
  2.5% { transform: rotate(-2.7deg); }
  5% { transform: rotate(-9.7deg); }
  7.5% { transform: rotate(-19.6deg); }
  12.5% { transform: rotate(-42.4deg); }
  15% { transform: rotate(-52.3deg); }
  17.5% { transform: rotate(-59.3deg); }
  20% { transform: rotate(-62deg); }
  70% { transform: rotate(-62deg); }
  72.5% { transform: rotate(-60.3deg); }
  75% { transform: rotate(-55.6deg); }
  77.5% { transform: rotate(-48.6deg); }
  87.5% { transform: rotate(-13.4deg); }
  90% { transform: rotate(-6.4deg); }
  92.5% { transform: rotate(-1.7deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-hand-r {
  0% { transform: none; }
  2.5% { transform: rotate(-3.4deg); }
  5% { transform: rotate(-12.2deg); }
  7.5% { transform: rotate(-24.7deg); }
  12.5% { transform: rotate(-53.3deg); }
  15% { transform: rotate(-65.8deg); }
  17.5% { transform: rotate(-74.6deg); }
  20% { transform: rotate(-78deg); }
  22.5% { transform: rotate(-71.5deg); }
  25% { transform: rotate(-56.2deg); }
  27.5% { transform: rotate(-38.4deg); }
  30% { transform: rotate(-24.3deg); }
  32.5% { transform: rotate(-20.3deg); }
  35% { transform: rotate(-29.1deg); }
  40% { transform: rotate(-63deg); }
  42.5% { transform: rotate(-75.5deg); }
  45% { transform: rotate(-76.9deg); }
  47.5% { transform: rotate(-66.1deg); }
  52.5% { transform: rotate(-31.9deg); }
  55% { transform: rotate(-21.1deg); }
  57.5% { transform: rotate(-22.5deg); }
  60% { transform: rotate(-35deg); }
  65% { transform: rotate(-68.9deg); }
  67.5% { transform: rotate(-77.7deg); }
  70% { transform: rotate(-75.8deg); }
  72.5% { transform: rotate(-69.4deg); }
  75% { transform: rotate(-61.1deg); }
  85% { transform: rotate(-21.6deg); }
  87.5% { transform: rotate(-13deg); }
  90% { transform: rotate(-6.2deg); }
  92.5% { transform: rotate(-1.6deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-arm-l {
  0% { transform: none; }
  5% { transform: rotate(1.6deg); }
  15% { transform: rotate(8.4deg); }
  20% { transform: rotate(10deg); }
  72.5% { transform: rotate(10deg); }
  77.5% { transform: rotate(8.6deg); }
  90% { transform: rotate(1.2deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person .la-person__fx-limb, .la-person .la-person__joined, .la-person .la-person__body, .la-person .la-person__arm-r, .la-person .la-person__hand-r, .la-person .la-person__arm-l { animation: none !important; } }
`

export function PersonIcon({ size = 24, animate, className, ...props }: PersonIconProps) {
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
      className={`la-person${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m15 21-.578-1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0-2.422 5.266L9 21" />
      <g className="la-person__body">
        <path d="M12 8v6" />
        <circle cx="12" cy="4" r="1" fill="currentColor" />
        <path className="la-person__joined" d="M7 13s2.415-5 5-5 5 5 5 5" />
        <g className="la-person__arm-r">
          <path className="la-person__fx-limb" d="M12 8C13.086 8 14.141 8.882 15.001 9.905" />
          <g className="la-person__hand-r"><path className="la-person__fx-limb" d="M15.001 9.905C16.188 11.318 17 13 17 13" /></g>
        </g>
        <g className="la-person__arm-l">
          <path className="la-person__fx-limb" d="M8.531 10.5C9.458 9.25 10.708 8 12 8" />
          <g><path className="la-person__fx-limb" d="M7 13C7 13 7.604 11.75 8.531 10.5" /></g>
        </g>
      </g>
    </svg>
  )
}

export default PersonIcon
