import { useId, type SVGProps } from 'react'

export interface SwissFrancIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Safe in Zurich: solid gold bars slam down one, two, and the franc sign is stamped into the third, which drops on top of the
// pile with a thud and gleams. Then the pile is put away and the franc is back.
const css = `
.la-swiss-franc { overflow: visible; }
.la-swiss-franc .la-swiss-franc__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-swiss-franc .la-swiss-franc__fx-b1, .la-swiss-franc .la-swiss-franc__fx-b2, .la-swiss-franc .la-swiss-franc__fx-top { opacity: 0; }
.la-swiss-franc .la-swiss-franc__fx-top-in { transform-box: view-box; transform-origin: 12px 10px; }
.la-swiss-franc .la-swiss-franc__pile { transform-box: view-box; transform-origin: 12px 22px; }
.la-swiss-franc .la-swiss-franc__fx-gleam { transform: scale(0); transform-box: view-box; transform-origin: 19px 5.4px; }
.la-swiss-franc:hover .la-swiss-franc__sign, .la-swiss-franc.la-on .la-swiss-franc__sign { animation: la-swiss-franc-sign 1.3s both; }
.la-swiss-franc:hover .la-swiss-franc__real, .la-swiss-franc.la-on .la-swiss-franc__real { animation: la-swiss-franc-real 1.3s steps(1, end) both; }
.la-swiss-franc:hover .la-swiss-franc__fx-b1, .la-swiss-franc.la-on .la-swiss-franc__fx-b1 { animation: la-swiss-franc-fx-b1 1.3s steps(1, end) both; }
.la-swiss-franc:hover .la-swiss-franc__fx-b2, .la-swiss-franc.la-on .la-swiss-franc__fx-b2 { animation: la-swiss-franc-fx-b2 1.3s steps(1, end) both; }
.la-swiss-franc:hover .la-swiss-franc__fx-top, .la-swiss-franc.la-on .la-swiss-franc__fx-top { animation: la-swiss-franc-fx-top 1.3s steps(1, end) both; }
.la-swiss-franc:hover .la-swiss-franc__fx-b1-in, .la-swiss-franc.la-on .la-swiss-franc__fx-b1-in { animation: la-swiss-franc-fx-b1-in 1.3s both; }
.la-swiss-franc:hover .la-swiss-franc__fx-b2-in, .la-swiss-franc.la-on .la-swiss-franc__fx-b2-in { animation: la-swiss-franc-fx-b2-in 1.3s both; }
.la-swiss-franc:hover .la-swiss-franc__fx-top-in, .la-swiss-franc.la-on .la-swiss-franc__fx-top-in { animation: la-swiss-franc-fx-top-in 1.3s both; }
.la-swiss-franc:hover .la-swiss-franc__pile, .la-swiss-franc.la-on .la-swiss-franc__pile { animation: la-swiss-franc-pile 1.3s both; }
.la-swiss-franc:hover .la-swiss-franc__fx-gleam, .la-swiss-franc.la-on .la-swiss-franc__fx-gleam { animation: la-swiss-franc-fx-gleam 1.3s both; }
@keyframes la-swiss-franc-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77% { transform: translate(0, -8.5px) scale(0.42); stroke-width: 4px; animation-timing-function: steps(1, end); }
  20% { transform: translate(0, -8.5px) scale(0.42); stroke-width: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62% { transform: translate(0, -10px) scale(0.42); stroke-width: 4px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.23% { transform: translate(0, -8.5px) scale(0.42); stroke-width: 4px; animation-timing-function: steps(1, end); }
  40% { transform: translate(0, -8.5px) scale(0.42); stroke-width: 4px; animation-timing-function: steps(1, end); }
  83.08% { transform: translate(0, -1.8px) scale(0.42); stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-swiss-franc-real {
  0% { opacity: 1; }
  40% { opacity: 0; }
  83.08%, 100% { opacity: 1; }
}
@keyframes la-swiss-franc-fx-b1 {
  0% { opacity: 0; }
  10.77% { opacity: 1; }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-swiss-franc-fx-b2 {
  0% { opacity: 0; }
  20.77% { opacity: 1; }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-swiss-franc-fx-top {
  0% { opacity: 0; }
  40% { opacity: 1; }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-swiss-franc-fx-b1-in {
  0% { transform: translate(-5px, -20px); animation-timing-function: steps(1, end); }
  10.77% { transform: translate(-5px, -20px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 100% { transform: none; }
}
@keyframes la-swiss-franc-fx-b2-in {
  0% { transform: translate(5px, -20px); animation-timing-function: steps(1, end); }
  20.77% { transform: translate(5px, -20px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { transform: none; }
}
@keyframes la-swiss-franc-fx-top-in {
  0% { transform: translateY(-6.7px) scale(.8); animation-timing-function: steps(1, end); }
  40% { transform: translateY(-6.7px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.62% { transform: translateY(-6.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; }
}
@keyframes la-swiss-franc-pile {
  0% { transform: none; animation-timing-function: steps(1, end); }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.08% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.77%, 73.85% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08% { transform: scale(.7); animation-timing-function: steps(1, end); }
  83.85%, 100% { transform: none; }
}
@keyframes la-swiss-franc-fx-gleam {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  55.38% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.08%, 100% { transform: scale(0) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-swiss-franc .la-swiss-franc__sign, .la-swiss-franc .la-swiss-franc__real, .la-swiss-franc .la-swiss-franc__fx-b1, .la-swiss-franc .la-swiss-franc__fx-b2, .la-swiss-franc .la-swiss-franc__fx-top, .la-swiss-franc .la-swiss-franc__fx-b1-in, .la-swiss-franc .la-swiss-franc__fx-b2-in, .la-swiss-franc .la-swiss-franc__fx-top-in, .la-swiss-franc .la-swiss-franc__pile, .la-swiss-franc .la-swiss-franc__fx-gleam { animation: none !important; } }
`

export function SwissFrancIcon({ size = 24, animate, className, ...props }: SwissFrancIconProps) {
  const id = `la-swiss-franc-${useId().replace(/\W/g, '')}`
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
      className={`la-swiss-franc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-stamp`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g transform="translate(12 9.9) scale(.36) translate(-12 -12)"><path stroke="#000" strokeWidth={4} d="M10 10h7M10 20V5a1 1 0 0 1 1-1h7M6 16h9" /></g>
        </mask>
      </defs>
      <g className="la-swiss-franc__real">
        <g className="la-swiss-franc__sign">
          <path d="M10 10h7" />
          <path d="M10 20V5a1 1 0 0 1 1-1h7" />
          <path d="M6 16h9" />
        </g>
      </g>
      <g className="la-swiss-franc__pile" fill="currentColor" stroke="none">
        <g className="la-swiss-franc__fx-b1"><path className="la-swiss-franc__fx-b1-in" d="M2.4 15h7.2a1 1 0 0 1 1 .8l1 5.4a1 1 0 0 1-1 1.2h-9.2a1 1 0 0 1-1-1.2l1-5.4a1 1 0 0 1 1-.8z" /></g>
        <g className="la-swiss-franc__fx-b2"><path className="la-swiss-franc__fx-b2-in" d="M14.4 15h7.2a1 1 0 0 1 1 .8l1 5.4a1 1 0 0 1-1 1.2h-9.2a1 1 0 0 1-1-1.2l1-5.4a1 1 0 0 1 1-.8z" /></g>
        <g className="la-swiss-franc__fx-top"><g className="la-swiss-franc__fx-top-in"><path className="la-swiss-franc__fx-top-in-art" mask={`url(#${id}-stamp)`} d="M8 5.9h8a1 1 0 0 1 1 .8l1.1 6a1 1 0 0 1-1 1.2H6.9a1 1 0 0 1-1-1.2l1.1-6a1 1 0 0 1 1-.8z" /></g></g>
      </g>
      <path className="la-swiss-franc__fx-gleam" fill="currentColor" stroke="none" d="M19 1.0q0.57 3.83 4.4 4.4-3.83 0.57-4.4 4.4-0.57-3.83-4.4-4.4 3.83-0.57 4.4-4.4z" />
    </svg>
  )
}

export default SwissFrancIcon
