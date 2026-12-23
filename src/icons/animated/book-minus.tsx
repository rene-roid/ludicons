import { type SVGProps, useId } from 'react'

export interface BookMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Taken
// off the shelf: the minus drops into the pages and three books stand in its place; they are taken away one by one
// until only the minus is left.
const css = `
.la-book-minus .la-book-minus__fx-book-1, .la-book-minus .la-book-minus__fx-book-2, .la-book-minus .la-book-minus__fx-book-3 { opacity: 0; }
.la-book-minus:hover .la-book-minus__dip, .la-book-minus.la-on .la-book-minus__dip { animation: la-book-minus-dip 1.2s both; }
.la-book-minus:hover .la-book-minus__sign, .la-book-minus.la-on .la-book-minus__sign { animation: la-book-minus-sign 1.2s both; }
.la-book-minus:hover .la-book-minus__fx-book-1, .la-book-minus.la-on .la-book-minus__fx-book-1 { animation: la-book-minus-book-1 1.2s both; }
.la-book-minus:hover .la-book-minus__fx-book-2, .la-book-minus.la-on .la-book-minus__fx-book-2 { animation: la-book-minus-book-2 1.2s both; }
.la-book-minus:hover .la-book-minus__fx-book-3, .la-book-minus.la-on .la-book-minus__fx-book-3 { animation: la-book-minus-book-3 1.2s both; }
@keyframes la-book-minus-dip {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83%, 100% { transform: none; }
}
@keyframes la-book-minus-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5.83% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83%, 80% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-book-minus-book-1 {
  0% { opacity: 0; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.33%, 68.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5% { opacity: 1; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  77.67%, 100% { opacity: 0; transform: translateY(12.5px); }
}
@keyframes la-book-minus-book-2 {
  0% { opacity: 0; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.33%, 55.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65% { opacity: 1; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  65.17%, 100% { opacity: 0; transform: translateY(12.5px); }
}
@keyframes la-book-minus-book-3 {
  0% { opacity: 0; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.33%, 43.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.5% { opacity: 1; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  52.67%, 100% { opacity: 0; transform: translateY(12.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__dip, .la-book-minus .la-book-minus__sign, .la-book-minus .la-book-minus__fx-book-1, .la-book-minus .la-book-minus__fx-book-2, .la-book-minus .la-book-minus__fx-book-3 { animation: none !important; } }
`

export function BookMinusIcon({ size = 24, animate, className, ...props }: BookMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-minus-page-${uid}`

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
      className={`la-book-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-minus__dip">
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book-minus__sign">
            <path d="M9 10h6" />
          </g>
          <path className="la-book-minus__fx-book-1" fill="currentColor" stroke="none" d="M6.2 17.8L9.3 17.8L9.3 9.1L6.2 9.1zM6.2 8.1L9.3 8.1L9.3 5.8L6.2 5.8z" />
          <path className="la-book-minus__fx-book-2" fill="currentColor" stroke="none" d="M10.3 17.8L13.4 17.8L13.4 9.1L10.3 9.1zM10.3 8.1L13.4 8.1L13.4 5.8L10.3 5.8z" />
          <path className="la-book-minus__fx-book-3" fill="currentColor" stroke="none" d="M16.54 17.77L19.55 17.02L17.59 9.16L14.58 9.91zM14.34 8.94L17.35 8.19L16.79 5.96L13.78 6.71z" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookMinusIcon
