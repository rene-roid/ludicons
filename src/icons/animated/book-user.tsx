import { useId, type SVGProps } from 'react'

export interface BookUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The next contact: a new page comes down over the cover and pushes the person out at the bottom, then the next person comes up on it,
// head first with the shoulders just behind (as in contact).
const css = `
.la-book-user__fx-page { opacity: 0; }
.la-book-user:hover .la-book-user__head, .la-book-user.la-on .la-book-user__head { animation: la-book-user-head .9s both; }
.la-book-user:hover .la-book-user__shoulders, .la-book-user.la-on .la-book-user__shoulders { animation: la-book-user-shoulders .9s both; }
.la-book-user:hover .la-book-user__fx-page, .la-book-user.la-on .la-book-user__fx-page { animation: la-book-user-page .9s both; }
@keyframes la-book-user-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  33.33%, 38.89% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  75.56%, 100% { transform: none; }
}
@keyframes la-book-user-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  33.33%, 52.22% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  88.89%, 100% { transform: none; }
}
@keyframes la-book-user-page {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  33.33% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  33.44%, 100% { opacity: 0; transform: translateY(15px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-user .la-book-user__head, .la-book-user .la-book-user__shoulders, .la-book-user .la-book-user__fx-page { animation: none !important; } }
`

export function BookUserIcon({ size = 24, animate, className, ...props }: BookUserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-book-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-book-user-cover-${uid}`}>
          <path d="M4 2h16v14.500H4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-book-user-cover-${uid})`}>
        <path className="la-book-user__shoulders" d="M15 13a3 3 0 1 0-6 0" />
        <circle className="la-book-user__head" cx="12" cy="8" r="2" />
      </g>
      <path className="la-book-user__fx-page" d="M6 2h13" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  )
}

export default BookUserIcon
