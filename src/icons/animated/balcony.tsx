import type { SVGProps } from 'react'

export interface BalconyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Airing the room: the two glass doors are swung open from the middle, each folding back against its own side of the
// frame; the doorway stands open for a beat, then the doors are pulled shut. The mullion is one Lucide path running down
// into the railing, so stand-ins play the two door edges and the baluster below them.
const css = `
.la-balcony .la-balcony__fx-door-l, .la-balcony .la-balcony__fx-door-r, .la-balcony .la-balcony__fx-post { opacity: 0; }
.la-balcony:hover .la-balcony__mullion, .la-balcony.la-on .la-balcony__mullion { animation: la-balcony-hide 1.1s steps(1, end) both; }
.la-balcony:hover .la-balcony__fx-post, .la-balcony.la-on .la-balcony__fx-post { animation: la-balcony-show 1.1s steps(1, end) both; }
.la-balcony:hover .la-balcony__fx-door-l, .la-balcony.la-on .la-balcony__fx-door-l { animation: la-balcony-show 1.1s steps(1, end) both, la-balcony-open-l 1.1s both; }
.la-balcony:hover .la-balcony__fx-door-r, .la-balcony.la-on .la-balcony__fx-door-r { animation: la-balcony-show 1.1s steps(1, end) both, la-balcony-open-r 1.1s both; }
@keyframes la-balcony-hide {
  0% { opacity: 1; }
  4% { opacity: 0; }
  90%, 100% { opacity: 1; }
}
@keyframes la-balcony-show {
  0% { opacity: 0; }
  4% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-balcony-open-l {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  38%, 54% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-balcony-open-r {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  38%, 54% { transform: translateX(6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-balcony .la-balcony__mullion, .la-balcony .la-balcony__fx-post, .la-balcony .la-balcony__fx-door-l, .la-balcony .la-balcony__fx-door-r { animation: none !important; } }
`

export function BalconyIcon({ size = 24, animate, className, ...props }: BalconyIconProps) {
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
      className={`la-balcony${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-balcony__mullion" d="M12 8v14" />
      <path d="M18 15V8A6 6 0 0 0 6 8h12" />
      <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
      <path d="M6 8v7" />
      <path d="M8 15v7" />
      <path d="M16 15v7" />
      <path d="M3 15h18" />
      {/* the mullion split into the two door edges and the baluster under them */}
      <path className="la-balcony__fx-post" d="M12 15v7" />
      <path className="la-balcony__fx-door-l" d="M12 8v7" />
      <path className="la-balcony__fx-door-r" d="M12 8v7" />
    </svg>
  )
}

export default BalconyIcon
