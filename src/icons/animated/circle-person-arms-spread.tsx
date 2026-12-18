import type { SVGProps } from 'react'

export interface CirclePersonArmsSpreadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Star jump: the figure crouches, dropping its arms, then springs up into a star, its arms flung up into a V and its
// legs kicked wide; it hangs a beat at the top, drops back down, lands with its knees giving a little and straightens
// up into its pose. The ring holds still.
// Lucide draws both arms as one path and the left leg and the torso as another, so while it moves they are swapped
// for exact stand-ins (the arms split at the neck, the leg split from the torso; their round caps fill the joins the
// same way), handed back on the last frame. Arms turn about the neck (12, 11), legs about the hip (12, 14). The jump is
// 1u, which keeps the head 1.5u clear of the ring; the raised arms stay .6u clear of the head.
const css = `
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-limb { opacity: 0; }
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-r { transform-box: view-box; transform-origin: 12px 11px; opacity: 0; }
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-leg-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__leg-r { transform-box: view-box; transform-origin: 12px 14px; }
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-leg-l { opacity: 0; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__body, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__body { animation: la-circle-person-arms-spread-jump 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__joined, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__joined { animation: la-circle-person-arms-spread-hide 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-limb, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-limb { animation: la-circle-person-arms-spread-show 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-arm-l { animation: la-circle-person-arms-spread-show 1.1s both, la-circle-person-arms-spread-arm-l 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-arm-r, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-arm-r { animation: la-circle-person-arms-spread-show 1.1s both, la-circle-person-arms-spread-arm-r 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-leg-l, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-leg-l { animation: la-circle-person-arms-spread-show 1.1s both, la-circle-person-arms-spread-leg-l 1.1s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__leg-r, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__leg-r { animation: la-circle-person-arms-spread-leg-r 1.1s both; }
@keyframes la-circle-person-arms-spread-jump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  31%, 39% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  50% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-arm-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  31%, 39% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  52% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-arm-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  31%, 39% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  52% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-leg-l {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  31%, 39% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  50%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-leg-r {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  31%, 39% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  50%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-hide {
  0%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-person-arms-spread-show {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-person-arms-spread .la-circle-person-arms-spread__body, .la-circle-person-arms-spread .la-circle-person-arms-spread__joined, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-limb, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-r, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-leg-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__leg-r { animation: none !important; } }
`

export function CirclePersonArmsSpreadIcon({ size = 24, animate, className, ...props }: CirclePersonArmsSpreadIconProps) {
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
      className={`la-circle-person-arms-spread${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-person-arms-spread__body">
        <path className="la-circle-person-arms-spread__leg-r" d="m15 17-3-3" />
        <path className="la-circle-person-arms-spread__joined" d="M8 10s2 1 4 1 4-1 4-1" />
        <path className="la-circle-person-arms-spread__joined" d="m9 17 3-3v-3" />
        <circle cx="12" cy="7" r=".5" fill="currentColor" />
        {/* stand-ins for the joined arms and the left leg + torso, so each limb can swing on its own */}
        <path className="la-circle-person-arms-spread__fx-limb la-circle-person-arms-spread__fx-arm-l" d="M8 10C8 10 10 11 12 11" />
        <path className="la-circle-person-arms-spread__fx-limb la-circle-person-arms-spread__fx-arm-r" d="M12 11C14 11 16 10 16 10" />
        <path className="la-circle-person-arms-spread__fx-limb la-circle-person-arms-spread__fx-leg-l" d="M9 17l3-3" />
        <path className="la-circle-person-arms-spread__fx-limb" d="M12 14v-3" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CirclePersonArmsSpreadIcon
