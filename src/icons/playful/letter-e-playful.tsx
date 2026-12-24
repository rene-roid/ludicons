import { type SVGProps, useId } from 'react'

export interface LetterEPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// E is for elephant: the E pops into an elephant, which swings its trunk up over its head, gives itself a shower and
// lets it hang again.
const css = `
.la-letter-e-playful .la-letter-e-playful__letter { transform-box: view-box; transform-origin: 11px 13px; }
.la-letter-e-playful .la-letter-e-playful__fx-elephant { transform-box: view-box; transform-origin: 11px 13px; }
.la-letter-e-playful .la-letter-e-playful__fx-elephant { opacity: 0; }
.la-letter-e-playful .la-letter-e-playful__fx-water { opacity: 0; }
.la-letter-e-playful:hover .la-letter-e-playful__letter, .la-letter-e-playful.la-on .la-letter-e-playful__letter { animation: la-letter-e-playful-letter 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-elephant, .la-letter-e-playful.la-on .la-letter-e-playful__fx-elephant { animation: la-letter-e-playful-thing 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__trunk, .la-letter-e-playful.la-on .la-letter-e-playful__trunk { animation: la-letter-e-playful-trunk 1.3s both; }
.la-letter-e-playful:hover .la-letter-e-playful__fx-water, .la-letter-e-playful.la-on .la-letter-e-playful__fx-water { animation: la-letter-e-playful-shower 1.3s both; }
@keyframes la-letter-e-playful-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.69% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.15%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-e-playful-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.23%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-e-playful-trunk {
  0% { d: path("M18.6 10.5C20.8 11.5 21.2 14.5 20.4 18.6"); animation-timing-function: linear; }
  17.69% { d: path("M18.6 10.5C20.8 11.5 21.2 14.5 20.4 18.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { d: path("M18.6 10.5C21.4 10.6 22 7 20.6 3.6"); animation-timing-function: linear; }
  64.62% { d: path("M18.6 10.5C21.4 10.6 22 7 20.6 3.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.46%, 100% { d: path("M18.6 10.5C20.8 11.5 21.2 14.5 20.4 18.6"); }
}
@keyframes la-letter-e-playful-shower {
  0% { opacity: 0; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: 17; animation-timing-function: steps(1, end); }
  32.31% { opacity: 1; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: 17; animation-timing-function: linear; }
  66.15% { opacity: 1; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: -13; animation-timing-function: steps(1, end); }
  66.23%, 100% { opacity: 0; stroke-dasharray: 1 3 1 3 1 30; stroke-dashoffset: -13; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-e-playful .la-letter-e-playful__letter, .la-letter-e-playful .la-letter-e-playful__fx-elephant, .la-letter-e-playful .la-letter-e-playful__trunk, .la-letter-e-playful .la-letter-e-playful__fx-water { animation: none !important; } }
`

export function LetterEPlayfulIcon({ size = 24, animate, className, ...props }: LetterEPlayfulIconProps) {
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
      className={`la-letter-e-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-e-playful-features-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path stroke="#000" strokeWidth={1.4} d="M12.6 8.2c-2.6-.2-3.6 5.6-.2 6.4 1.6.3 2.4-1 2.3-2.4" />
          <circle cx="17.2" cy="9.4" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-letter-e-playful__letter">
        <path d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
        <path d="M6 12h8" />
      </g>
      <g className="la-letter-e-playful__fx-elephant">
        <path className="la-letter-e-playful__fx-elephant-bit" strokeWidth={1.6} d="M2.6 11.5c-1 1-1.2 2.5-1 4" />
        <g mask={`url(#la-letter-e-playful-features-${uid})`}>
          <path className="la-letter-e-playful__fx-elephant-bit" fill="currentColor" stroke="none" d="M7.5 7H15c3 0 5 1.8 5 4.6 0 2.4-1.6 4-3.6 4.2v4.4a.8.8 0 0 1-.8.8h-2.4a.8.8 0 0 1-.8-.8V17H7v3.2a.8.8 0 0 1-.8.8H3.8a.8.8 0 0 1-.8-.8L2.5 12c0-3 2-5 5-5z" />
        </g>
        <path className="la-letter-e-playful__fx-elephant-bit la-letter-e-playful__trunk" strokeWidth={3} d="M18.6 10.5C20.8 11.5 21.2 14.5 20.4 18.6" />
      </g>
      <path className="la-letter-e-playful__fx-water" d="M18.4 2.6C14 .8 8 1.4 6 6" />
    </svg>
  )
}

export default LetterEPlayfulIcon
