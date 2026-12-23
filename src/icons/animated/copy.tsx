import type { SVGProps } from 'react'

export interface CopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the front sheet draws back, then is pushed up toward the original and, 4u short of it, snaps onto it so
// the two are one sheet (at that offset the back sheet's corner lies exactly on the front square's top and left
// edges); held a beat, then a fresh copy snaps 4.6u off it, tilted 14° as paper is when it is pulled, and slides back down
// flat into place. The snaps skip the offsets where two same-size squares would double their outlines.
const css = `
.la-copy__sheet { transform-box: fill-box; transform-origin: center; }
.la-copy:hover .la-copy__sheet, .la-copy.la-on .la-copy__sheet { animation: la-copy-peel 1.1s both; }
@keyframes la-copy-peel {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  9% { transform: translate(.6px, .6px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  24% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  24.1%, 37% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  37.1% { transform: translate(-1.4px, -1.4px) rotate(-14deg); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-copy .la-copy__sheet { animation: none !important; } }
`

export function CopyIcon({ size = 24, animate, className, ...props }: CopyIconProps) {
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
      className={`la-copy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <rect className="la-copy__sheet" width="14" height="14" x="8" y="8" rx="2" ry="2" />
    </svg>
  )
}

export default CopyIcon
