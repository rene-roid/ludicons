import type { SVGProps } from 'react'

export interface BoxesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacking: the top box is hoisted off the pair, tipping up on its left (it shrinks a little, line weight kept,
// so it clears the top edge), hangs a beat and is dropped back crooked: it lands on its right corner (the right
// box jolts) and slaps down flat (the left box jolts). It only tilts while it is in the air, so its outline never
// crosses the boxes under it.
const css = `
.la-boxes__lift { transform-box: view-box; transform-origin: 17px 10.5px; }
.la-boxes:hover .la-boxes__lift, .la-boxes.la-on .la-boxes__lift { animation: la-boxes-lift .7s both; }
.la-boxes:hover .la-boxes__base-r, .la-boxes.la-on .la-boxes__base-r { animation: la-boxes-jolt .7s both; }
.la-boxes:hover .la-boxes__base-l, .la-boxes.la-on .la-boxes__base-l { animation: la-boxes-jolt .7s .05s both; }
@keyframes la-boxes-lift {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  25% { transform: translateY(-2.2px) rotate(6deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  32.5% { transform: translateY(-2.3px) rotate(6.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.25% { transform: rotate(3.5deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-boxes-jolt {
  0%, 41.25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.25% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes .la-boxes__lift, .la-boxes .la-boxes__base-r, .la-boxes .la-boxes__base-l { animation: none !important; } }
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
        <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
        <path d="M12 8 7.26 5.15" />
        <path d="m12 8 4.74-2.85" />
        <path d="M12 13.5V8" />
      </g>
    </svg>
  )
}

export default BoxesIcon
