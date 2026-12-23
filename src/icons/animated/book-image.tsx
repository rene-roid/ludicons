import { type SVGProps, useId } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). A day
// in the picture: the sun sets behind the hill, the moon comes up and goes down again, and the sun rises, shining.
const css = `
.la-book-image .la-book-image__fx-shine, .la-book-image .la-book-image__fx-moon { opacity: 0; }
.la-book-image:hover .la-book-image__dip, .la-book-image.la-on .la-book-image__dip { animation: la-book-image-dip 1.25s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.25s both; }
.la-book-image:hover .la-book-image__fx-moon, .la-book-image.la-on .la-book-image__fx-moon { animation: la-book-image-moon 1.25s both; }
.la-book-image:hover .la-book-image__fx-shine, .la-book-image.la-on .la-book-image__fx-shine { animation: la-book-image-shine 1.25s both; }
@keyframes la-book-image-dip {
  0%, 80% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.8%, 63.2% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-book-image-moon {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4%, 48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-book-image-shine {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  93.6%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__dip, .la-book-image .la-book-image__sun, .la-book-image .la-book-image__fx-moon, .la-book-image .la-book-image__fx-shine { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-book-image-sky-${uid}`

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
      className={`la-book-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={skyId}>
          <path d="M5 3h14v8.3l-.4-.4a3 3 0 0 0-4.2 0L8.8 16.5H5z" />
        </clipPath>
      </defs>
      <g className="la-book-image__dip">
        <path d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
        <g clipPath={`url(#${skyId})`}>
          <g className="la-book-image__sun">
            <circle cx="10" cy="8" r="2" />
            <circle className="la-book-image__fx-shine" cx="10" cy="8" r="2.6" fill="currentColor" />
          </g>
          <path className="la-book-image__fx-moon" fill="currentColor" stroke="none" d="M11.4 4.1a4.3 4.3 0 1 0 3.7 6.3 3.9 3.9 0 0 1-3.7-6.3z" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookImageIcon
