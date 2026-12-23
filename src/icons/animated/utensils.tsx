import { useId, type SVGProps } from 'react'

export interface UtensilsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dinner is served: a fat meatball is stuck on the fork, the knife swings over and chops it clean in two, the halves come apart
// and are eaten one after the other while the knife is laid back in its place.
const css = `
.la-utensils .la-utensils__knife { transform-box: view-box; transform-origin: 21px 22px; }
.la-utensils .la-utensils__cut { transform-box: view-box; transform-origin: 21px 22px; }
.la-utensils .la-utensils__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 7px 8px; }
.la-utensils .la-utensils__fx-hole-1 { opacity: 0; }
.la-utensils .la-utensils__fx-hole-2 { opacity: 0; }
.la-utensils .la-utensils__fx-whole { opacity: 0; }
.la-utensils .la-utensils__fx-half-1 { opacity: 0; }
.la-utensils .la-utensils__fx-half-2 { opacity: 0; }
.la-utensils:hover .la-utensils__knife, .la-utensils.la-on .la-utensils__knife { animation: la-utensils-knife 1.2s both; }
.la-utensils:hover .la-utensils__cut, .la-utensils.la-on .la-utensils__cut { animation: la-utensils-knife 1.2s both; }
.la-utensils:hover .la-utensils__fx-ball, .la-utensils.la-on .la-utensils__fx-ball { animation: la-utensils-fx-ball 1.2s both; }
.la-utensils:hover .la-utensils__fx-hole-1, .la-utensils.la-on .la-utensils__fx-hole-1 { animation: la-utensils-fx-hole-1 1.2s both; }
.la-utensils:hover .la-utensils__fx-hole-2, .la-utensils.la-on .la-utensils__fx-hole-2 { animation: la-utensils-fx-hole-2 1.2s both; }
.la-utensils:hover .la-utensils__fx-whole, .la-utensils.la-on .la-utensils__fx-whole { animation: la-utensils-fx-whole 1.2s both; }
.la-utensils:hover .la-utensils__fx-half-1, .la-utensils.la-on .la-utensils__fx-half-1 { animation: la-utensils-fx-half-1 1.2s both; }
.la-utensils:hover .la-utensils__fx-half-2, .la-utensils.la-on .la-utensils__fx-half-2 { animation: la-utensils-fx-half-2 1.2s both; }
@keyframes la-utensils-knife {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  33.33% { transform: translate(-3.2px, -2.2px) rotate(-43deg); animation-timing-function: steps(1, end); }
  39.17% { transform: translate(-3.2px, -2.2px) rotate(-43deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  66.67% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-utensils-fx-ball {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-utensils-fx-hole-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-utensils-fx-hole-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-utensils-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  33.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-utensils-fx-half-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: translate(1.5px, -1.1px); animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-utensils-fx-half-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { opacity: 1; transform: translate(-0.8px, 0.7px); animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-utensils .la-utensils__knife, .la-utensils .la-utensils__cut, .la-utensils .la-utensils__fx-ball, .la-utensils .la-utensils__fx-hole-1, .la-utensils .la-utensils__fx-hole-2, .la-utensils .la-utensils__fx-whole, .la-utensils .la-utensils__fx-half-1, .la-utensils .la-utensils__fx-half-2 { animation: none !important; } }
`

export function UtensilsIcon({ size = 24, animate, className, ...props }: UtensilsIconProps) {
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
      className={`la-utensils${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-utensils-top-${id}`}>
          <path d="M-2.2-2.6H24V26.5z" />
        </clipPath>
        <clipPath id={`la-utensils-low-${id}`}>
          <path d="M-2.2-2.6V26.5H24z" />
        </clipPath>
        <mask id={`la-utensils-knife-${id}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-utensils__cut" d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" fill="#000" stroke="#000" strokeWidth={4.4} />
        </mask>
        <mask id={`la-utensils-fork-${id}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <circle className="la-utensils__fx-hole-1" clipPath={`url(#la-utensils-top-${id})`} cx="7" cy="8" r="4.9" fill="#000" stroke="none" />
          <circle className="la-utensils__fx-hole-2" clipPath={`url(#la-utensils-low-${id})`} cx="7" cy="8" r="4.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-utensils-knife-${id})`}>
        <g mask={`url(#la-utensils-fork-${id})`}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
        </g>
        <g className="la-utensils__fx-ball">
          <circle className="la-utensils__fx-whole" cx="7" cy="8" r="5.2" fill="currentColor" stroke="none" />
          <g className="la-utensils__fx-half-1">
            <circle className="la-utensils__fx-half-1-solid" clipPath={`url(#la-utensils-top-${id})`} cx="7" cy="8" r="5.2" fill="currentColor" stroke="none" />
          </g>
          <g className="la-utensils__fx-half-2">
            <circle className="la-utensils__fx-half-2-solid" clipPath={`url(#la-utensils-low-${id})`} cx="7" cy="8" r="5.2" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <g className="la-utensils__knife">
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
      </g>
    </svg>
  )
}

export default UtensilsIcon
