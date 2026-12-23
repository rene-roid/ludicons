import type { SVGProps } from 'react'

export interface BookTypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Trying
// on typefaces: the serif T becomes a fat poster letter, then a curly handwritten one, then a hollow one, and goes
// back to its own.
const css = `
.la-book-type .la-book-type__fx-fat, .la-book-type .la-book-type__fx-script, .la-book-type .la-book-type__fx-hollow { opacity: 0; }
.la-book-type .la-book-type__serif { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-type .la-book-type__fx-fat { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-type .la-book-type__fx-script { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-type .la-book-type__fx-hollow { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-type:hover .la-book-type__dip, .la-book-type.la-on .la-book-type__dip { animation: la-book-type-dip 1.2s both; }
.la-book-type:hover .la-book-type__serif, .la-book-type.la-on .la-book-type__serif { animation: la-book-type-serif 1.2s both; }
.la-book-type:hover .la-book-type__fx-fat, .la-book-type.la-on .la-book-type__fx-fat { animation: la-book-type-fat 1.2s both; }
.la-book-type:hover .la-book-type__fx-script, .la-book-type.la-on .la-book-type__fx-script { animation: la-book-type-script 1.2s both; }
.la-book-type:hover .la-book-type__fx-hollow, .la-book-type.la-on .la-book-type__fx-hollow { animation: la-book-type-hollow 1.2s both; }
@keyframes la-book-type-dip {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 28.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.17%, 51.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.5%, 75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-book-type-serif {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.17%, 100% { opacity: 1; transform: none; }
}
@keyframes la-book-type-fat {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  28.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-type-script {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  28.33% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-type-hollow {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-type .la-book-type__dip, .la-book-type .la-book-type__serif, .la-book-type .la-book-type__fx-fat, .la-book-type .la-book-type__fx-script, .la-book-type .la-book-type__fx-hollow { animation: none !important; } }
`

export function BookTypeIcon({ size = 24, animate, className, ...props }: BookTypeIconProps) {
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
      className={`la-book-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-type__dip">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-type__serif">
          <path d="M10 13h4" />
          <path d="M12 6v7" />
          <path d="M16 8V6H8v2" />
        </g>
        <path className="la-book-type__fx-fat" fill="currentColor" stroke="none" d="M6.6 4.6h10.8v3.8h-3.3v6.2H9.9V8.4H6.6z" />
        <path className="la-book-type__fx-script" d="M7.2 7.8c.5-1.7 2-2.2 3.8-1.7 2.1.6 4 .7 6-.5M13.4 6.6l-1.7 5.6c-.5 1.6-2 2-3.3 1.1" />
        <path className="la-book-type__fx-hollow" strokeWidth="1.5" d="M7 5h10v3.2h-3.2v6h-3.6v-6H7z" />
      </g>
    </svg>
  )
}

export default BookTypeIcon
