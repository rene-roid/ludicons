import { useId } from 'react'
import type { SVGProps } from 'react'

export interface PersonSwimmingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swims front crawl: both arms wheel over the head, into the water and back under it, one full turn each, while the body
// rolls and surges and the waves stream past the other way.
// Lucide draws both arms as one path, so while it moves it is swapped for exact stand-ins split at the joints;
// the original comes back on the last frame. The arms turn about the shoulder (11, 10)
// and are masked below the water line. They whip past the head and linger where they are clear of it. The waves are longer stand-ins that slide by exactly two periods behind a mask,
// with a dot riding each edge as the round cap.
const css = `
.la-person-swimming .la-person-swimming__fx-limb { opacity: 0; }
.la-person-swimming .la-person-swimming__arm-a { transform-box: view-box; transform-origin: 11px 10px; }
.la-person-swimming .la-person-swimming__arm-b { transform-box: view-box; transform-origin: 11px 10px; }
.la-person-swimming:hover .la-person-swimming__fx-limb, .la-person-swimming.la-on .la-person-swimming__fx-limb { animation: la-person-swimming-show 1.2s both; }
.la-person-swimming:hover .la-person-swimming__joined, .la-person-swimming.la-on .la-person-swimming__joined { animation: la-person-swimming-hide 1.2s both; }
.la-person-swimming:hover .la-person-swimming__body, .la-person-swimming.la-on .la-person-swimming__body { animation: la-person-swimming-body 1.2s linear both; }
.la-person-swimming:hover .la-person-swimming__arm-a, .la-person-swimming.la-on .la-person-swimming__arm-a { animation: la-person-swimming-arm-a 1.2s linear both; }
.la-person-swimming:hover .la-person-swimming__arm-b, .la-person-swimming.la-on .la-person-swimming__arm-b { animation: la-person-swimming-arm-b 1.2s linear both; }
.la-person-swimming:hover .la-person-swimming__flow, .la-person-swimming.la-on .la-person-swimming__flow { animation: la-person-swimming-flow 1.2s linear both; }
.la-person-swimming:hover .la-person-swimming__cap, .la-person-swimming.la-on .la-person-swimming__cap { animation: la-person-swimming-cap 1.2s linear both; }
@keyframes la-person-swimming-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-swimming-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-swimming-body {
  0% { transform: none; }
  6.944% { transform: translate(.69px, -.18px); }
  12.5% { transform: translate(.9px, -.5px); }
  18.056% { transform: translate(.69px, -.82px); }
  25% { transform: translate(0px, -1px); }
  31.944% { transform: translate(-.69px, -.82px); }
  37.5% { transform: translate(-.9px, -.5px); }
  43.056% { transform: translate(-.69px, -.18px); }
  50% { transform: translate(0px, 0px); }
  56.944% { transform: translate(.69px, -.18px); }
  61.111% { transform: translate(.89px, -.41px); }
  66.667% { transform: translate(.78px, -.75px); }
  73.611% { transform: translate(.16px, -.99px); }
  80.556% { transform: translate(-.58px, -.88px); }
  86.111% { transform: translate(-.89px, -.59px); }
  91.667% { transform: translate(-.78px, -.25px); }
  95.833% { transform: translate(-.45px, -.07px); }
  100% { transform: none; }
}
@keyframes la-person-swimming-arm-a {
  0% { transform: rotate(-360deg); }
  9.722% { transform: rotate(-338.3deg); }
  13.889% { transform: rotate(-327deg); }
  16.667% { transform: rotate(-318deg); }
  18.056% { transform: rotate(-310.4deg); }
  19.444% { transform: rotate(-295.9deg); }
  22.222% { transform: rotate(-260.1deg); }
  23.611% { transform: rotate(-246.3deg); }
  25% { transform: rotate(-239.4deg); }
  27.778% { transform: rotate(-230.6deg); }
  31.944% { transform: rotate(-219.9deg); }
  43.056% { transform: rotate(-197.6deg); }
  48.611% { transform: rotate(-184.1deg); }
  58.333% { transform: rotate(-153.7deg); }
  66.667% { transform: rotate(-125.4deg); }
  68.056% { transform: rotate(-117.7deg); }
  69.444% { transform: rotate(-102.8deg); }
  72.222% { transform: rotate(-66.1deg); }
  73.611% { transform: rotate(-52deg); }
  75% { transform: rotate(-45deg); }
  77.778% { transform: rotate(-36.6deg); }
  81.944% { transform: rotate(-27.2deg); }
  86.111% { transform: rotate(-20.7deg); }
  94.444% { transform: rotate(-10deg); }
  100% { transform: none; }
}
@keyframes la-person-swimming-arm-b {
  0% { transform: rotate(-360deg); }
  9.722% { transform: rotate(-338.3deg); }
  13.889% { transform: rotate(-327deg); }
  16.667% { transform: rotate(-318deg); }
  18.056% { transform: rotate(-310.4deg); }
  19.444% { transform: rotate(-295.9deg); }
  22.222% { transform: rotate(-260.1deg); }
  23.611% { transform: rotate(-246.3deg); }
  25% { transform: rotate(-239.4deg); }
  27.778% { transform: rotate(-230.6deg); }
  31.944% { transform: rotate(-219.9deg); }
  43.056% { transform: rotate(-197.6deg); }
  48.611% { transform: rotate(-184.1deg); }
  58.333% { transform: rotate(-153.7deg); }
  66.667% { transform: rotate(-125.4deg); }
  68.056% { transform: rotate(-117.7deg); }
  69.444% { transform: rotate(-102.8deg); }
  72.222% { transform: rotate(-66.1deg); }
  73.611% { transform: rotate(-52deg); }
  75% { transform: rotate(-45deg); }
  77.778% { transform: rotate(-36.6deg); }
  81.944% { transform: rotate(-27.2deg); }
  86.111% { transform: rotate(-20.7deg); }
  94.444% { transform: rotate(-10deg); }
  100% { transform: none; }
}
@keyframes la-person-swimming-flow {
  0% { transform: translate(20px, 0px); }
  13.889% { transform: translate(17.95px, 0px); }
  25% { transform: translate(15.95px, 0px); }
  36.111% { transform: translate(13.51px, 0px); }
  61.111% { transform: translate(7.16px, 0px); }
  72.222% { transform: translate(4.62px, 0px); }
  77.778% { transform: translate(3.5px, 0px); }
  84.722% { transform: translate(2.27px, 0px); }
  100% { transform: none; }
}
@keyframes la-person-swimming-cap {
  0% { transform: none; }
  8.333% { transform: translate(0px, .73px); }
  12.5% { transform: translate(0px, .93px); }
  16.667% { transform: translate(0px, 1px); }
  20.833% { transform: translate(0px, .91px); }
  23.611% { transform: translate(0px, .74px); }
  26.389% { transform: translate(0px, .47px); }
  34.722% { transform: translate(0px, -.71px); }
  37.5% { transform: translate(0px, -.93px); }
  40.278% { transform: translate(0px, -1px); }
  43.056% { transform: translate(0px, -.92px); }
  45.833% { transform: translate(0px, -.68px); }
  52.778% { transform: translate(0px, .49px); }
  55.556% { transform: translate(0px, .82px); }
  58.333% { transform: translate(0px, .98px); }
  61.111% { transform: translate(0px, .98px); }
  63.889% { transform: translate(0px, .84px); }
  66.667% { transform: translate(0px, .56px); }
  75% { transform: translate(0px, -.62px); }
  80.556% { transform: translate(0px, -.96px); }
  84.722% { transform: translate(0px, -.99px); }
  90.278% { transform: translate(0px, -.81px); }
  94.444% { transform: translate(0px, -.53px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-swimming .la-person-swimming__fx-limb, .la-person-swimming .la-person-swimming__joined, .la-person-swimming .la-person-swimming__body, .la-person-swimming .la-person-swimming__arm-a, .la-person-swimming .la-person-swimming__arm-b, .la-person-swimming .la-person-swimming__flow, .la-person-swimming .la-person-swimming__cap { animation: none !important; } }
`

export function PersonSwimmingIcon({ size = 24, animate, className, ...props }: PersonSwimmingIconProps) {
  const id = useId().replace(/[^\w-]/g, '')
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
      className={`la-person-swimming${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-air`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="15" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-sea`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="2" y="0" width="20" height="24" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path className="la-person-swimming__joined" d="M2 15q2.5 2 5 0t5 0 5 0 5 0" />
      <path className="la-person-swimming__joined" d="M2 20q2.5 2 5 0t5 0 5 0 5 0" />
      <g mask={`url(#${id}-sea)`}>
        <g className="la-person-swimming__flow">
          <path className="la-person-swimming__fx-limb" d="M-18 15q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0" />
          <path className="la-person-swimming__fx-limb" d="M-18 20q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0" />
        </g>
      </g>
      <g className="la-person-swimming__cap">
        <path className="la-person-swimming__fx-limb" d="M2 15h0M22 15h0M2 20h0M22 20h0" />
      </g>
      <path className="la-person-swimming__joined" d="m11 10-4 5" />
      <path className="la-person-swimming__joined" d="M6 4s.17 4.706 5 6c.978.262 2.092.617 2.745 1C16.315 12.507 17 15 17 15" />
      <g mask={`url(#${id}-air)`}>
        <g className="la-person-swimming__body">
          <path className="la-person-swimming__fx-limb" d="M11 10L7 15l-1.6 2" />
          <g className="la-person-swimming__arm-a"><path className="la-person-swimming__fx-limb" d="M6 4C6 4 6.17 8.706 11 10" /></g>
          <g className="la-person-swimming__arm-b"><path className="la-person-swimming__fx-limb" d="M11 10C11.978 10.262 13.092 10.617 13.745 11C16.315 12.507 17 15 17 15" /></g>
        </g>
      </g>
      <g className="la-person-swimming__body"><circle cx="14.914" cy="6.414" r="1" fill="currentColor" /></g>
    </svg>
  )
}

export default PersonSwimmingIcon
