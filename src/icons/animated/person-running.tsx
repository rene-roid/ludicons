import { type SVGProps } from 'react'

export interface PersonRunningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running: one long stride and then the other, on the spot, the arms driving against the legs, and it ends back in its stride.
// Lucide joins the trunk with one leg and both arms with each other, so while it runs they are swapped for stand-ins split at
// the joints; the body rises and falls so that the lower foot stays on the ground. Built like person-walking.
const css = `
.la-person-running .la-person-running__fx-limb, .la-person-running .la-person-running__fx-hip { opacity: 0; }
.la-person-running .la-person-running__thigh-a { transform-box: view-box; transform-origin: 10.5px 13.4px; }
.la-person-running .la-person-running__shin-a { transform-box: view-box; transform-origin: 14px 16.4px; }
.la-person-running .la-person-running__thigh-b { transform-box: view-box; transform-origin: 10.5px 13.4px; }
.la-person-running .la-person-running__shin-b { transform-box: view-box; transform-origin: 7.5px 19px; }
.la-person-running .la-person-running__arm-a { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-running .la-person-running__fore-a { transform-box: view-box; transform-origin: 16.3px 10.9px; }
.la-person-running .la-person-running__arm-b { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-running .la-person-running__fore-b { transform-box: view-box; transform-origin: 8.6px 8px; }
.la-person-running:hover .la-person-running__joined, .la-person-running.la-on .la-person-running__joined { animation: la-person-running-joined 0.86s both; }
.la-person-running:hover .la-person-running__fx-hip, .la-person-running.la-on .la-person-running__fx-hip { animation: la-person-running-hip 0.86s both; }
.la-person-running:hover .la-person-running__fx-limb, .la-person-running.la-on .la-person-running__fx-limb { animation: la-person-running-limb 0.86s both; }
.la-person-running:hover .la-person-running__body, .la-person-running.la-on .la-person-running__body { animation: la-person-running-body 0.86s both; }
.la-person-running:hover .la-person-running__thigh-a, .la-person-running.la-on .la-person-running__thigh-a { animation: la-person-running-thigh-a 0.86s both; }
.la-person-running:hover .la-person-running__shin-a, .la-person-running.la-on .la-person-running__shin-a { animation: la-person-running-shin-a 0.86s both; }
.la-person-running:hover .la-person-running__thigh-b, .la-person-running.la-on .la-person-running__thigh-b { animation: la-person-running-thigh-b 0.86s both; }
.la-person-running:hover .la-person-running__shin-b, .la-person-running.la-on .la-person-running__shin-b { animation: la-person-running-shin-b 0.86s both; }
.la-person-running:hover .la-person-running__arm-a, .la-person-running.la-on .la-person-running__arm-a { animation: la-person-running-arm-a 0.86s both; }
.la-person-running:hover .la-person-running__fore-a, .la-person-running.la-on .la-person-running__fore-a { animation: la-person-running-fore-a 0.86s both; }
.la-person-running:hover .la-person-running__arm-b, .la-person-running.la-on .la-person-running__arm-b { animation: la-person-running-arm-b 0.86s both; }
.la-person-running:hover .la-person-running__fore-b, .la-person-running.la-on .la-person-running__fore-b { animation: la-person-running-fore-b 0.86s both; }
@keyframes la-person-running-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.12% { opacity: 0; animation-timing-function: steps(1, end); }
  91.86%, 100% { opacity: 1; }
}
@keyframes la-person-running-hip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.63% { opacity: 1; animation-timing-function: steps(1, end); }
  80.23%, 100% { opacity: 0; }
}
@keyframes la-person-running-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.12% { opacity: 1; animation-timing-function: steps(1, end); }
  91.86%, 100% { opacity: 0; }
}
@keyframes la-person-running-body {
  0% { transform: none; animation-timing-function: linear; }
  15.35% { transform: translateY(-1.02px); animation-timing-function: linear; }
  23.02% { transform: translateY(-1.28px); animation-timing-function: linear; }
  30.58% { transform: translateY(-0.81px); animation-timing-function: linear; }
  38.26% { transform: translateY(0px); animation-timing-function: linear; }
  45.93% { transform: translateY(-0.03px); animation-timing-function: linear; }
  61.28% { transform: translateY(-1.51px); animation-timing-function: linear; }
  76.51% { transform: translateY(-1.59px); animation-timing-function: linear; }
  84.19% { transform: translateY(0px); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-thigh-a {
  0% { transform: none; animation-timing-function: linear; }
  15.35% { transform: rotate(23deg); animation-timing-function: linear; }
  30.58% { transform: rotate(60.3deg); animation-timing-function: linear; }
  38.26% { transform: rotate(73.8deg); animation-timing-function: linear; }
  45.93% { transform: rotate(77.6deg); animation-timing-function: linear; }
  53.6% { transform: rotate(62.3deg); animation-timing-function: linear; }
  68.95% { transform: rotate(13.8deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-7.8deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-shin-a {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(-7.2deg); animation-timing-function: linear; }
  15.35% { transform: rotate(-10.4deg); animation-timing-function: linear; }
  23.02% { transform: rotate(-21deg); animation-timing-function: linear; }
  30.58% { transform: rotate(-27.8deg); animation-timing-function: linear; }
  38.26% { transform: rotate(-11.7deg); animation-timing-function: linear; }
  53.6% { transform: rotate(34.1deg); animation-timing-function: linear; }
  61.28% { transform: rotate(51.2deg); animation-timing-function: linear; }
  68.95% { transform: rotate(53.3deg); animation-timing-function: linear; }
  76.51% { transform: rotate(43.7deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-thigh-b {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(-15.3deg); animation-timing-function: linear; }
  23.02% { transform: rotate(-63.8deg); animation-timing-function: linear; }
  30.58% { transform: rotate(-85.3deg); animation-timing-function: linear; }
  38.26% { transform: rotate(-86.4deg); animation-timing-function: linear; }
  53.6% { transform: rotate(-67.6deg); animation-timing-function: linear; }
  61.28% { transform: rotate(-54.5deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-17.3deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-3.7deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-shin-b {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(21.7deg); animation-timing-function: linear; }
  15.35% { transform: rotate(38.7deg); animation-timing-function: linear; }
  23.02% { transform: rotate(40.9deg); animation-timing-function: linear; }
  30.58% { transform: rotate(31.3deg); animation-timing-function: linear; }
  45.93% { transform: rotate(-12.4deg); animation-timing-function: linear; }
  53.6% { transform: rotate(-19.6deg); animation-timing-function: linear; }
  61.28% { transform: rotate(-22.9deg); animation-timing-function: linear; }
  68.95% { transform: rotate(-33.4deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-40.2deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-24.1deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-arm-a {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(8.6deg); animation-timing-function: linear; }
  15.35% { transform: rotate(32deg); animation-timing-function: linear; }
  30.58% { transform: rotate(96deg); animation-timing-function: linear; }
  38.26% { transform: rotate(119.4deg); animation-timing-function: linear; }
  45.93% { transform: rotate(128deg); animation-timing-function: linear; }
  53.6% { transform: rotate(119.4deg); animation-timing-function: linear; }
  61.28% { transform: rotate(96deg); animation-timing-function: linear; }
  76.51% { transform: rotate(32deg); animation-timing-function: linear; }
  84.19% { transform: rotate(8.6deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-fore-a {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(-6deg); animation-timing-function: linear; }
  15.35% { transform: rotate(-20.5deg); animation-timing-function: linear; }
  23.02% { transform: rotate(-31deg); animation-timing-function: linear; }
  30.58% { transform: rotate(-27.5deg); animation-timing-function: linear; }
  38.26% { transform: rotate(-18.1deg); animation-timing-function: linear; }
  45.93% { transform: rotate(-14deg); animation-timing-function: linear; }
  53.6% { transform: rotate(-18.1deg); animation-timing-function: linear; }
  61.28% { transform: rotate(-27.5deg); animation-timing-function: linear; }
  68.95% { transform: rotate(-31deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-20.5deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-6deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-arm-b {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(-9.4deg); animation-timing-function: linear; }
  15.35% { transform: rotate(-35deg); animation-timing-function: linear; }
  30.58% { transform: rotate(-105deg); animation-timing-function: linear; }
  38.26% { transform: rotate(-130.6deg); animation-timing-function: linear; }
  45.93% { transform: rotate(-140deg); animation-timing-function: linear; }
  53.6% { transform: rotate(-130.6deg); animation-timing-function: linear; }
  61.28% { transform: rotate(-105deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-35deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-9.4deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@keyframes la-person-running-fore-b {
  0% { transform: none; animation-timing-function: linear; }
  7.67% { transform: rotate(-12.3deg); animation-timing-function: linear; }
  15.35% { transform: rotate(-41.4deg); animation-timing-function: linear; }
  23.02% { transform: rotate(-58deg); animation-timing-function: linear; }
  30.58% { transform: rotate(-39.4deg); animation-timing-function: linear; }
  38.26% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  45.93% { transform: rotate(4deg); animation-timing-function: linear; }
  53.6% { transform: rotate(-8.8deg); animation-timing-function: linear; }
  61.28% { transform: rotate(-39.4deg); animation-timing-function: linear; }
  68.95% { transform: rotate(-58deg); animation-timing-function: linear; }
  76.51% { transform: rotate(-41.4deg); animation-timing-function: linear; }
  84.19% { transform: rotate(-12.3deg); animation-timing-function: linear; }
  91.86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-running .la-person-running__joined, .la-person-running .la-person-running__fx-hip, .la-person-running .la-person-running__fx-limb, .la-person-running .la-person-running__body, .la-person-running .la-person-running__thigh-a, .la-person-running .la-person-running__shin-a, .la-person-running .la-person-running__thigh-b, .la-person-running .la-person-running__shin-b, .la-person-running .la-person-running__arm-a, .la-person-running .la-person-running__fore-a, .la-person-running .la-person-running__arm-b, .la-person-running .la-person-running__fore-b { animation: none !important; } }
`

export function PersonRunningIcon({ size = 24, animate, className, ...props }: PersonRunningIconProps) {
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
      className={`la-person-running${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-running__body">
        <g className="la-person-running__joined">
          <path d="M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8" />
          <path d="M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11" />
          <path d="M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988" />
        </g>
        <circle cx="13" cy="4" r="1" fill="currentColor" />
        <g className="la-person-running__fx-limb">
          <path className="la-person-running__fx-limb-s" d="M10.5 13.4a2 2 0 0 1 .017-1.27L12 8" />
          <g className="la-person-running__thigh-a">
            <path className="la-person-running__fx-limb-s" d="M10.5 13.4a2 2 0 0 0 .757 1.047l1.886 1.314a2 2 0 0 1 .85 1.4" />
            <path className="la-person-running__fx-limb-s la-person-running__shin-a" d="M14.003 17.161a2 2 0 0 1-.003.24V21" />
          </g>
          <g className="la-person-running__thigh-b">
            <path className="la-person-running__fx-hip" d="M10.4 13.6 8.659 17.024" />
            <path className="la-person-running__fx-limb-s" d="m8.659 17.024-.58.988a2 2 0 0 1-.6.63" />
            <path className="la-person-running__fx-limb-s la-person-running__shin-b" d="M7.479 18.642a2 2 0 0 1-1.125.358H4" />
          </g>
          <g className="la-person-running__arm-a">
            <path className="la-person-running__fx-limb-s" d="M12 8h1.234a2 2 0 0 1 1.67.9l1.088 1.65a1 1 0 0 0 .4.36" />
            <path className="la-person-running__fx-limb-s la-person-running__fore-a" d="M16.392 10.91a1 1 0 0 0 .435.09H19" />
          </g>
          <g className="la-person-running__arm-b">
            <path className="la-person-running__fx-limb-s" d="M12 8H9.597a2 2 0 0 0-1.2.4" />
            <path className="la-person-running__fx-limb-s la-person-running__fore-b" d="M8.397 8.4a2 2 0 0 0-.285.26L6 11" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonRunningIcon
