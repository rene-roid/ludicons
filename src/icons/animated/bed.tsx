import type { SVGProps } from 'react'

export interface BedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making the bed (side view): the mattress is pressed down at the foot end, then hauled up by it, hinging rigidly
// at the headboard, hangs a beat, and is let go: it drops fast and lands with a thud that rattles the headboard post,
// and the foot leg bounces once before it settles.
const css = `
.la-bed .la-bed__mattress { transform-box: view-box; transform-origin: 2px 8px; }
.la-bed .la-bed__post { transform-box: view-box; transform-origin: 2px 20px; }
.la-bed:hover .la-bed__mattress, .la-bed.la-on .la-bed__mattress { animation: la-bed-heave 1.1s both; }
.la-bed:hover .la-bed__post, .la-bed.la-on .la-bed__post { animation: la-bed-jolt 1.1s both; }
@keyframes la-bed-heave {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  30% { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(-7.6deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-7.2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { transform: rotate(1.2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: rotate(-1.8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { transform: rotate(.5deg); animation-timing-function: ease-out; }
  78% { transform: rotate(-.2deg); animation-timing-function: ease-in-out; }
  85%, 100% { transform: none; }
}
@keyframes la-bed-jolt {
  0%, 56% { transform: none; animation-timing-function: ease-out; }
  59% { transform: rotate(-2.6deg); animation-timing-function: ease-in-out; }
  64% { transform: rotate(1.6deg); animation-timing-function: ease-in-out; }
  69% { transform: rotate(-.6deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(.5deg); animation-timing-function: ease-in-out; }
  83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bed .la-bed__mattress, .la-bed .la-bed__post { animation: none !important; } }
`

export function BedIcon({ size = 24, animate, className, ...props }: BedIconProps) {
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
      className={`la-bed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bed__post" d="M2 4v16" />
      <g className="la-bed__mattress">
        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <path d="M2 17h20" />
        <path d="M6 8v9" />
      </g>
    </svg>
  )
}

export default BedIcon
