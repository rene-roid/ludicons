import type { SVGProps } from 'react'

export interface BoxesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacking: the top box is lifted off the pair, tipped, and set back down crooked: it lands on its right corner
// (the right box jolts), falls flat, rocks over onto its left corner (the left box jolts) and settles back on
// the stack. Two nested groups tip it about each of its bottom side corners, so it always rocks on a corner and
// never sinks into the boxes under it.
const css = `
.la-boxes__tip-r { transform-box: view-box; transform-origin: 17px 10.5px; }
.la-boxes__tip-l { transform-box: view-box; transform-origin: 7px 10.5px; }
.la-boxes:hover .la-boxes__lift, .la-boxes.la-on .la-boxes__lift { animation: la-boxes-lift 1.1s both; }
.la-boxes:hover .la-boxes__tip-r, .la-boxes.la-on .la-boxes__tip-r { animation: la-boxes-tip-r 1.1s both; }
.la-boxes:hover .la-boxes__tip-l, .la-boxes.la-on .la-boxes__tip-l { animation: la-boxes-tip-l 1.1s both; }
.la-boxes:hover .la-boxes__base-r, .la-boxes.la-on .la-boxes__base-r { animation: la-boxes-jolt 1.1s both; }
.la-boxes:hover .la-boxes__base-l, .la-boxes.la-on .la-boxes__base-l { animation: la-boxes-jolt 1.1s .1s both; }
@keyframes la-boxes-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.82%, 25.45% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.73%, 100% { transform: none; }
}
@keyframes la-boxes-tip-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.82%, 32.73% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42.73%, 58.18% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  66.36% { transform: rotate(3.5deg); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  74.55%, 100% { transform: none; }
}
@keyframes la-boxes-tip-l {
  0%, 42.73% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  50.45% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  58.18%, 100% { transform: none; }
}
@keyframes la-boxes-jolt {
  0%, 32.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.91% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes .la-boxes__lift, .la-boxes .la-boxes__tip-r, .la-boxes .la-boxes__tip-l, .la-boxes .la-boxes__base-r, .la-boxes .la-boxes__base-l { animation: none !important; } }
`

export function BoxesIcon({ size = 24, animate, className, ...props }: BoxesIconProps) {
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
      className={`la-boxes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-boxes__base-l">
        <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
        <path d="m7 16.5-4.74-2.85" />
        <path d="m7 16.5 5-3" />
        <path d="M7 16.5v5.17" />
      </g>
      <g className="la-boxes__base-r">
        <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
        <path d="m17 16.5-5-3" />
        <path d="m17 16.5 4.74-2.85" />
        <path d="M17 16.5v5.17" />
      </g>
      <g className="la-boxes__lift">
        <g className="la-boxes__tip-r">
          <g className="la-boxes__tip-l">
            <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
            <path d="M12 8 7.26 5.15" />
            <path d="m12 8 4.74-2.85" />
            <path d="M12 13.5V8" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BoxesIcon
