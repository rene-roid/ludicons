import { useId, type SVGProps } from 'react'

export interface NewspaperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The next edition: the page rolls up inside the paper, the next front page comes in with a big solid picture,
// stands for a beat, and rolls on until the first one is back, line for line where it was.
const css = `
.la-newspaper .la-newspaper__fx-next, .la-newspaper .la-newspaper__fx-again { opacity: 0; }
.la-newspaper:hover .la-newspaper__news, .la-newspaper.la-on .la-newspaper__news { animation: la-newspaper-news 1.1s both; }
.la-newspaper:hover .la-newspaper__fx-next, .la-newspaper.la-on .la-newspaper__fx-next { animation: la-newspaper-show 1.1s both; }
.la-newspaper:hover .la-newspaper__fx-again, .la-newspaper.la-on .la-newspaper__fx-again { animation: la-newspaper-show 1.1s both; }
@keyframes la-newspaper-news {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 48% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97% { transform: translateY(-36px); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@keyframes la-newspaper-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-newspaper .la-newspaper__news, .la-newspaper .la-newspaper__fx-next, .la-newspaper .la-newspaper__fx-again { animation: none !important; } }
`

export function NewspaperIcon({ size = 24, animate, className, ...props }: NewspaperIconProps) {
  const id = `la-newspaper-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-newspaper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-page`}><path d="M7 3h14v18H7z" /></clipPath>
      </defs>
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
      <g clipPath={`url(#${id}-page)`}>
        <g className="la-newspaper__news">
          <path d="M15 18h-5" />
          <path d="M18 14h-8" />
          <rect width="8" height="4" x="10" y="6" rx="1" />
          <g>
            <rect className="la-newspaper__fx-next" width="8" height="7" x="10" y="24" rx="1" fill="currentColor" />
            <path className="la-newspaper__fx-next" d="M18 36h-8" />
          </g>
          <g>
            <path className="la-newspaper__fx-again" d="M15 54h-5" />
            <path className="la-newspaper__fx-again" d="M18 50h-8" />
            <rect className="la-newspaper__fx-again" width="8" height="4" x="10" y="42" rx="1" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default NewspaperIcon
