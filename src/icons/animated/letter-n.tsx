import { useId, type SVGProps } from 'react'

export interface LetterNIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Its diagonal is a bar riding between the two posts: it levels out, so the N reads as an H, tips on over until the N
// stands mirrored, and is swung back through level to where it was.
const css = `
.la-letter-n .la-letter-n__fx-posts { opacity: 0; }
.la-letter-n .la-letter-n__fx-bar { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-n:hover .la-letter-n__letter, .la-letter-n.la-on .la-letter-n__letter { animation: la-letter-n-hide 1.15s both; }
.la-letter-n:hover .la-letter-n__fx-posts, .la-letter-n.la-on .la-letter-n__fx-posts { animation: la-letter-n-show 1.15s both; }
.la-letter-n:hover .la-letter-n__fx-bar, .la-letter-n.la-on .la-letter-n__fx-bar { animation: la-letter-n-swing 1.15s both; }
@keyframes la-letter-n-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-letter-n-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-letter-n-swing {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 36% { opacity: 1; transform: rotate(-54.9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54%, 65% { opacity: 1; transform: rotate(-109.8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-n .la-letter-n__letter, .la-letter-n .la-letter-n__fx-posts, .la-letter-n .la-letter-n__fx-bar { animation: none !important; } }
`

export function LetterNIcon({ size = 24, animate, className, ...props }: LetterNIconProps) {
  const id = `la-letter-n-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-letter-n${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the bar's ends run up and down inside the posts */}
        <clipPath id={`${id}-posts`}>
          <path d="M6-4h12v32H6z" />
        </clipPath>
      </defs>
      <path className="la-letter-n__letter" d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
      <path className="la-letter-n__fx-posts" d="M6 20V4.05M18 19.95V4" />
      <g clipPath={`url(#${id}-posts)`}>
        <path className="la-letter-n__fx-bar" d="M6.25 3.81 17.75 20.19" />
      </g>
    </svg>
  )
}

export default LetterNIcon
