import type { SVGProps } from 'react'

export interface CatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Watching a fly: the eyes snap to the right first, and the head turns after them a beat late, tilting into the
// turn while the face slides toward that side; then the eyes whip across to the left and the head swings after
// them; finally the eyes snap back to you and the head eases straight. The eyes always lead, the head follows.
const css = `
.la-cat__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-cat:hover .la-cat__head, .la-cat.la-on .la-cat__head { animation: la-cat-turn 1.2s both; }
.la-cat:hover .la-cat__face, .la-cat.la-on .la-cat__face { animation: la-cat-face 1.2s both; }
.la-cat:hover .la-cat__eyes, .la-cat.la-on .la-cat__eyes { animation: la-cat-look 1.2s both; }
@keyframes la-cat-look {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  7%, 34% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 66% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-cat-face {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateX(.8px); animation-timing-function: ease-in-out; }
  58%, 70% { transform: translateX(-.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-cat-turn {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  58%, 70% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cat .la-cat__head, .la-cat .la-cat__face, .la-cat .la-cat__eyes { animation: none !important; } }
`

export function CatIcon({ size = 24, animate, className, ...props }: CatIconProps) {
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
      className={`la-cat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cat__head">
        <path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5" />
        <g className="la-cat__face">
          <g className="la-cat__eyes">
            <path d="M8 14v.5" />
            <path d="M16 14v.5" />
          </g>
          <path d="M11.25 16.25h1.5L12 17z" />
        </g>
      </g>
    </svg>
  )
}

export default CatIcon
