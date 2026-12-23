import type { SVGProps } from 'react'

export interface LetterSIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// S is for snake: it draws its head back along its own curves, then slithers forward and strikes, flicking a forked
// tongue out of its head twice, and slides back into its coil.
const css = `
.la-letter-s .la-letter-s__fx-tongue { transform-box: view-box; transform-origin: 17px 4px; }
.la-letter-s .la-letter-s__fx-snake, .la-letter-s .la-letter-s__fx-tongue { opacity: 0; }
.la-letter-s:hover .la-letter-s__letter, .la-letter-s.la-on .la-letter-s__letter { animation: la-letter-s-hide 1.15s both; }
.la-letter-s:hover .la-letter-s__fx-snake, .la-letter-s.la-on .la-letter-s__fx-snake { animation: la-letter-s-slither 1.15s both; }
.la-letter-s:hover .la-letter-s__fx-tongue, .la-letter-s.la-on .la-letter-s__fx-tongue { animation: la-letter-s-flick 1.15s both; }
@keyframes la-letter-s-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-letter-s-slither {
  0% { opacity: 0; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: ease-in-out; }
  24%, 27% { opacity: 1; stroke-dasharray: 40 70; stroke-dashoffset: -10.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 80% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 44.13 70; stroke-dashoffset: -5; }
}
@keyframes la-letter-s-flick {
  0%, 35% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  35.1% { opacity: 1; transform: scale(.15); animation-timing-function: ease-out; }
  41%, 48% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  53% { opacity: 1; transform: scale(.45); animation-timing-function: ease-in-out; }
  60%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  83.1%, 100% { opacity: 0; transform: scale(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-s .la-letter-s__letter, .la-letter-s .la-letter-s__fx-snake, .la-letter-s .la-letter-s__fx-tongue { animation: none !important; } }
`

export function LetterSIcon({ size = 24, animate, className, ...props }: LetterSIconProps) {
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
      className={`la-letter-s${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-s__letter" d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6" />
      <path className="la-letter-s__fx-snake" d="M22 4H10a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H3" />
      <path className="la-letter-s__fx-tongue" strokeWidth={1.5} d="M16.6 4h4.6l2-2M21.2 4l2 2" />
    </svg>
  )
}

export default LetterSIcon
