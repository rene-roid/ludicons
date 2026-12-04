import type { SVGProps } from 'react'

export interface BedSingleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making the bed: the pillow is fluffed where it lies: squeezed flat from its bottom edge, puffed up tall, squeezed and
// puffed again a little less while it is rocked side to side, then given a last firm squash that thuds the frame,
// and it springs back plump.
const css = `
.la-bed-single .la-bed-single__frame { transform-box: view-box; transform-origin: 12px 20px; }
.la-bed-single .la-bed-single__shake, .la-bed-single .la-bed-single__plump { transform-box: view-box; transform-origin: 12px 10px; }
.la-bed-single:hover .la-bed-single__frame, .la-bed-single.la-on .la-bed-single__frame { animation: la-bed-single-thud 1.1s both; }
.la-bed-single:hover .la-bed-single__shake, .la-bed-single.la-on .la-bed-single__shake { animation: la-bed-single-shake 1.1s both; }
.la-bed-single:hover .la-bed-single__plump, .la-bed-single.la-on .la-bed-single__plump { animation: la-bed-single-plump 1.1s both; }
@keyframes la-bed-single-shake {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  24% { transform: translateX(.4px) rotate(3deg); animation-timing-function: ease-in-out; }
  35% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  45% { transform: translateX(.3px) rotate(2deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-bed-single-plump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: scale(1.12, .78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(.94, 1.15); animation-timing-function: ease-in-out; }
  35% { transform: scale(1.08, .85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: scale(.97, 1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: scale(.96, 1.06); animation-timing-function: ease-in-out; }
  73% { transform: scale(1.02, .97); animation-timing-function: ease-in-out; }
  82% { transform: scale(.995, 1.01); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-bed-single-thud {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { transform: translateY(.55px); animation-timing-function: ease-in-out; }
  62% { transform: translateY(-.2px); animation-timing-function: ease-in-out; }
  69%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bed-single .la-bed-single__frame, .la-bed-single .la-bed-single__shake, .la-bed-single .la-bed-single__plump { animation: none !important; } }
`

export function BedSingleIcon({ size = 24, animate, className, ...props }: BedSingleIconProps) {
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
      className={`la-bed-single${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bed-single__frame">
        <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
        <path d="M3 18h18" />
        <g className="la-bed-single__shake">
          <g className="la-bed-single__plump">
            <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BedSingleIcon
