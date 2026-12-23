import { useId, type SVGProps } from 'react'

export interface CroissantIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Breakfast: a mug of coffee turns up in the crook of the croissant, which leans over and dunks its end deep in it, holds it there, and comes
// up again with that end soaked dark. The mug is cleared away and the end dries out.
const css = `
.la-croissant .la-croissant__whole { transform-box: view-box; transform-origin: 9px 9px; }
.la-croissant .la-croissant__fx-mug { opacity: 0; transform-box: view-box; transform-origin: 17px 23px; }
.la-croissant .la-croissant__fx-hole { opacity: 0; transform-box: view-box; transform-origin: 17px 23px; }
.la-croissant .la-croissant__fx-soak { opacity: 0; }
.la-croissant:hover .la-croissant__whole, .la-croissant.la-on .la-croissant__whole { animation: la-croissant-whole 1.23s both; }
.la-croissant:hover .la-croissant__fx-mug, .la-croissant.la-on .la-croissant__fx-mug { animation: la-croissant-fx-mug 1.23s both; }
.la-croissant:hover .la-croissant__fx-hole, .la-croissant.la-on .la-croissant__fx-hole { animation: la-croissant-fx-mug 1.23s both; }
.la-croissant:hover .la-croissant__fx-soak, .la-croissant.la-on .la-croissant__fx-soak { animation: la-croissant-fx-soak 1.23s both; }
@keyframes la-croissant-whole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  15.45% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.15% { transform: translate(.4px, 1.2px) rotate(24deg); animation-timing-function: steps(1, end); }
  48.78% { transform: translate(.4px, 1.2px) rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  73.17% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-croissant-fx-mug {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  4.07% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.63% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.37% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.45% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-croissant-fx-soak {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34.15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  78.05% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  96.75% { opacity: 1; transform: translate(9px, -3px); animation-timing-function: steps(1, end); }
  96.83% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-croissant .la-croissant__whole, .la-croissant .la-croissant__fx-mug, .la-croissant .la-croissant__fx-hole, .la-croissant .la-croissant__fx-soak { animation: none !important; } }
`

export function CroissantIcon({ size = 24, animate, className, ...props }: CroissantIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-croissant${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-croissant-mug-${id}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-croissant__fx-hole" fill="#000" stroke="#000" strokeWidth={2.6} d="M13.2 15.6h7.6v4.4a3 3 0 0 1-3 3h-1.6a3 3 0 0 1-3-3z" />
        </mask>
        <clipPath id={`la-croissant-end-${id}`}>
          <path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42L14.2 10.3 18 10.2z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-croissant-mug-${id})`}>
        <g className="la-croissant__whole">
          <path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" />
          <path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" />
          <path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" />
          <path d="M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" />
          <path d="M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" />
          <g clipPath={`url(#la-croissant-end-${id})`}>
            <path className="la-croissant__fx-soak" fill="currentColor" stroke="none" d="M13 3h11v10H13z" />
          </g>
        </g>
      </g>
      <g className="la-croissant__fx-mug">
        <path className="la-croissant__fx-mug-body" fill="currentColor" stroke="none" d="M13.2 15.6h7.6v4.4a3 3 0 0 1-3 3h-1.6a3 3 0 0 1-3-3z" />
        <path className="la-croissant__fx-mug-handle" strokeWidth={1.5} d="M20.8 17.2h.6a1.6 1.6 0 0 1 0 3.2h-.8" />
      </g>
    </svg>
  )
}

export default CroissantIcon
