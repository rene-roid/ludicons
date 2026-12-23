import type { SVGProps } from 'react'

export interface CaseSensitiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two letters trade cases: the capital A is pressed down into an a and the small a shoots up into an A, they
// stand there the wrong way round, and trade back.
const css = `
.la-case-sensitive__first, .la-case-sensitive__fx-first { transform-box: view-box; transform-origin: 6.5px 16px; }
.la-case-sensitive__fx-first { opacity: 0; }
.la-case-sensitive:hover .la-case-sensitive__first, .la-case-sensitive.la-on .la-case-sensitive__first { animation: la-case-sensitive-first 1s both; }
.la-case-sensitive:hover .la-case-sensitive__fx-first, .la-case-sensitive.la-on .la-case-sensitive__fx-first { animation: la-case-sensitive-fx-first 1s both; }
.la-case-sensitive__second, .la-case-sensitive__fx-second { transform-box: view-box; transform-origin: 18px 16px; }
.la-case-sensitive__fx-second { opacity: 0; }
.la-case-sensitive:hover .la-case-sensitive__second, .la-case-sensitive.la-on .la-case-sensitive__second { animation: la-case-sensitive-second 1s both; }
.la-case-sensitive:hover .la-case-sensitive__fx-second, .la-case-sensitive.la-on .la-case-sensitive__fx-second { animation: la-case-sensitive-fx-second 1s both; }
@keyframes la-case-sensitive-first {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: scale(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  20.01%, 68% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  68.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-sensitive-fx-first {
  0%, 20% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  20.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  24% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 56% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  63% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  68.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-case-sensitive-second {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  15% { opacity: 1; transform: scale(1.12, .8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { opacity: 1; transform: scale(1, 1.18); animation-timing-function: linear; }
  23.01%, 62% { opacity: 0; transform: scale(1.1, 1); animation-timing-function: linear; }
  62.01% { opacity: 1; transform: scale(1.1, 1); animation-timing-function: ease-out; }
  66% { opacity: 1; transform: scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81%, 100% { opacity: 1; transform: none; }
}
@keyframes la-case-sensitive-fx-second {
  0%, 23% { opacity: 0; transform: scale(.88, .76); animation-timing-function: linear; }
  23.01% { opacity: 1; transform: scale(.88, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 51% { opacity: 1; transform: scale(0.94); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scale(.86, .72); animation-timing-function: linear; }
  62.01%, 100% { opacity: 0; transform: scale(.86, .72); }
}
@media (prefers-reduced-motion: reduce) { .la-case-sensitive .la-case-sensitive__first, .la-case-sensitive .la-case-sensitive__fx-first, .la-case-sensitive .la-case-sensitive__second, .la-case-sensitive .la-case-sensitive__fx-second { animation: none !important; } }
`

export function CaseSensitiveIcon({ size = 24, animate, className, ...props }: CaseSensitiveIconProps) {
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
      className={`la-case-sensitive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-case-sensitive__first">
        <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </g>
      <g className="la-case-sensitive__fx-first">
        <path className="la-case-sensitive__fx-first-stroke" d="M10 9v7" />
        <circle className="la-case-sensitive__fx-first-stroke" cx="6.5" cy="12.5" r="3.5" />
      </g>
      <g className="la-case-sensitive__second">
        <path d="M22 9v7" />
        <circle cx="18.5" cy="12.5" r="3.5" />
      </g>
      <g className="la-case-sensitive__fx-second">
        <path className="la-case-sensitive__fx-second-stroke" d="m13.4 16 4.039-9.69a.5.5 0 0 1 .923 0L22.4 16" />
        <path className="la-case-sensitive__fx-second-stroke" d="M14.704 13h6.392" />
      </g>
    </svg>
  )
}

export default CaseSensitiveIcon
