import type { SVGProps } from 'react'

export interface CirclePersonArmsSpreadPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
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
// 1u, which keeps the head 1.5u clear of the ring; the raised arms stay 1u clear of the head.
const css = `
.la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-limb { opacity: 0; }
.la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-arm-l, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-arm-r { transform-box: view-box; transform-origin: 12px 11px; opacity: 0; }
.la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-leg-l, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__leg-r { transform-box: view-box; transform-origin: 12px 14px; }
.la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-leg-l { opacity: 0; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__body, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__body { animation: la-circle-person-arms-spread-playful-jump 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__joined, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__joined { animation: la-circle-person-arms-spread-playful-hide 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__fx-limb, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__fx-limb { animation: la-circle-person-arms-spread-playful-show 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__fx-arm-l, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__fx-arm-l { animation: la-circle-person-arms-spread-playful-show 1s both, la-circle-person-arms-spread-playful-arm-l 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__fx-arm-r, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__fx-arm-r { animation: la-circle-person-arms-spread-playful-show 1s both, la-circle-person-arms-spread-playful-arm-r 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__fx-leg-l, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__fx-leg-l { animation: la-circle-person-arms-spread-playful-show 1s both, la-circle-person-arms-spread-playful-leg-l 1s both; }
.la-circle-person-arms-spread-playful:hover .la-circle-person-arms-spread-playful__leg-r, .la-circle-person-arms-spread-playful.la-on .la-circle-person-arms-spread-playful__leg-r { animation: la-circle-person-arms-spread-playful-leg-r 1s both; }
@keyframes la-circle-person-arms-spread-playful-jump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  33%, 43% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  55%, 58% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-playful-arm-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  33%, 43% { transform: rotate(25deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  56%, 58% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-playful-arm-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  33%, 43% { transform: rotate(-25deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  56%, 58% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-playful-leg-l {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  33%, 43% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  55%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-playful-leg-r {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  33%, 43% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.55, 0, .9, .55); }
  55%, 100% { transform: none; }
}
@keyframes la-circle-person-arms-spread-playful-hide {
  0%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-person-arms-spread-playful-show {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__body, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__joined, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-limb, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-arm-l, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-arm-r, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__fx-leg-l, .la-circle-person-arms-spread-playful .la-circle-person-arms-spread-playful__leg-r { animation: none !important; } }
`

export function CirclePersonArmsSpreadPlayfulIcon({ size = 24, animate, className, ...props }: CirclePersonArmsSpreadPlayfulIconProps) {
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
      className={`la-circle-person-arms-spread-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-person-arms-spread-playful__body">
        <path className="la-circle-person-arms-spread-playful__leg-r" d="m15 17-3-3" />
        <path className="la-circle-person-arms-spread-playful__joined" d="M8 10s2 1 4 1 4-1 4-1" />
        <path className="la-circle-person-arms-spread-playful__joined" d="m9 17 3-3v-3" />
        <circle cx="12" cy="7" r=".5" fill="currentColor" />
        {/* stand-ins for the joined arms and the left leg + torso, so each limb can swing on its own */}
        <path className="la-circle-person-arms-spread-playful__fx-limb la-circle-person-arms-spread-playful__fx-arm-l" d="M8 10C8 10 10 11 12 11" />
        <path className="la-circle-person-arms-spread-playful__fx-limb la-circle-person-arms-spread-playful__fx-arm-r" d="M12 11C14 11 16 10 16 10" />
        <path className="la-circle-person-arms-spread-playful__fx-limb la-circle-person-arms-spread-playful__fx-leg-l" d="M9 17l3-3" />
        <path className="la-circle-person-arms-spread-playful__fx-limb" d="M12 14v-3" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CirclePersonArmsSpreadPlayfulIcon
