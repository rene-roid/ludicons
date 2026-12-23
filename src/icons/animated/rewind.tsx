import type { SVGProps } from 'react'

export interface RewindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Racing back: the right triangle draws back, then charges left the way it points, rams the left one and shoves it 4u
// ahead; they fall back in line and do it once more, then ease home (fast-forward, mirrored). The lunge runs out past
// the left edge.
const css = `
.la-rewind { overflow: visible; }
.la-rewind:hover .la-rewind__back, .la-rewind.la-on .la-rewind__back { animation: la-rewind-charge 1.05s both; }
.la-rewind:hover .la-rewind__front, .la-rewind.la-on .la-rewind__front { animation: la-rewind-shoved 1.05s both; }
@keyframes la-rewind-charge {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translateX(2px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  19% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 37% { transform: translateX(-4px); animation-timing-function: ease-in-out; }
  54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 79% { transform: translateX(-4px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-rewind-shoved {
  0%, 19% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 37% { transform: translateX(-4px); animation-timing-function: ease-in-out; }
  52%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 79% { transform: translateX(-4px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rewind .la-rewind__back, .la-rewind .la-rewind__front { animation: none !important; } }
`

export function RewindIcon({ size = 24, animate, className, ...props }: RewindIconProps) {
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
      className={`la-rewind${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-rewind__front" d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
      <path className="la-rewind__back" d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
    </svg>
  )
}

export default RewindIcon
