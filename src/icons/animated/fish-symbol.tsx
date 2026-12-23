import type { SVGProps } from 'react'

export interface FishSymbolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The drawn fish comes alive: an eye pops open, the two strokes hinge where they cross, so its jaws open and its
// tail spreads, and it gobbles up three crumbs in a row, chomp, chomp, chomp.
const css = `
.la-fish-symbol .la-fish-symbol__fx-up, .la-fish-symbol .la-fish-symbol__fx-down, .la-fish-symbol .la-fish-symbol__fx-eye, .la-fish-symbol .la-fish-symbol__fx-f1, .la-fish-symbol .la-fish-symbol__fx-f2, .la-fish-symbol .la-fish-symbol__fx-f3 { opacity: 0; }
.la-fish-symbol .la-fish-symbol__fx-up-in, .la-fish-symbol .la-fish-symbol__fx-down-in { transform-box: view-box; transform-origin: 4.6px 12px; }
.la-fish-symbol .la-fish-symbol__fx-f1, .la-fish-symbol .la-fish-symbol__fx-f2, .la-fish-symbol .la-fish-symbol__fx-f3 { transform-box: fill-box; transform-origin: center; }
.la-fish-symbol:hover .la-fish-symbol__line, .la-fish-symbol.la-on .la-fish-symbol__line { animation: la-fish-symbol-line 1.2s steps(1, end) both; }
.la-fish-symbol:hover .la-fish-symbol__fx-up, .la-fish-symbol.la-on .la-fish-symbol__fx-up,
.la-fish-symbol:hover .la-fish-symbol__fx-down, .la-fish-symbol.la-on .la-fish-symbol__fx-down { animation: la-fish-symbol-fx-up 1.2s steps(1, end) both; }
.la-fish-symbol:hover .la-fish-symbol__fx-up-in, .la-fish-symbol.la-on .la-fish-symbol__fx-up-in { animation: la-fish-symbol-fx-up-in 1.2s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-down-in, .la-fish-symbol.la-on .la-fish-symbol__fx-down-in { animation: la-fish-symbol-fx-down-in 1.2s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-eye, .la-fish-symbol.la-on .la-fish-symbol__fx-eye { animation: la-fish-symbol-fx-eye 1.2s steps(1, end) both; }
.la-fish-symbol:hover .la-fish-symbol__fx-f1, .la-fish-symbol.la-on .la-fish-symbol__fx-f1 { animation: la-fish-symbol-fx-f1 1.2s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-f2, .la-fish-symbol.la-on .la-fish-symbol__fx-f2 { animation: la-fish-symbol-fx-f2 1.2s both; }
.la-fish-symbol:hover .la-fish-symbol__fx-f3, .la-fish-symbol.la-on .la-fish-symbol__fx-f3 { animation: la-fish-symbol-fx-f3 1.2s both; }
@keyframes la-fish-symbol-line { 0% { opacity: 1; } 1% { opacity: 0; } 90%, 100% { opacity: 1; } }
@keyframes la-fish-symbol-fx-up { 0% { opacity: 0; } 1% { opacity: 1; } 90%, 100% { opacity: 0; } }
@keyframes la-fish-symbol-fx-up-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26% { transform: rotate(-1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: rotate(-1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-fish-symbol-fx-down-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-fish-symbol-fx-eye { 0% { opacity: 0; } 8% { opacity: 1; } 88%, 100% { opacity: 0; } }
@keyframes la-fish-symbol-fx-f1 {
  0% { opacity: 0; transform: translateX(1px) scale(.3); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translateX(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31% { opacity: 1; transform: translateX(-7px) scale(.2); animation-timing-function: steps(1, end); }
  31.1% { opacity: 0; transform: translateX(-7px) scale(.2); }
  100% { opacity: 0; transform: translateX(-7px) scale(.2); }
}
@keyframes la-fish-symbol-fx-f2 {
  0% { opacity: 0; transform: translateX(1px) scale(.3); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translateX(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { opacity: 1; transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { opacity: 1; transform: translateX(-7px) scale(.2); animation-timing-function: steps(1, end); }
  57.1% { opacity: 0; transform: translateX(-7px) scale(.2); }
  100% { opacity: 0; transform: translateX(-7px) scale(.2); }
}
@keyframes la-fish-symbol-fx-f3 {
  0% { opacity: 0; transform: translateX(1px) scale(.3); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: translateX(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77% { opacity: 1; transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 1; transform: translateX(-7px) scale(.2); animation-timing-function: steps(1, end); }
  83.1% { opacity: 0; transform: translateX(-7px) scale(.2); }
  100% { opacity: 0; transform: translateX(-7px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-fish-symbol .la-fish-symbol__line, .la-fish-symbol .la-fish-symbol__fx-up, .la-fish-symbol .la-fish-symbol__fx-down, .la-fish-symbol .la-fish-symbol__fx-up-in, .la-fish-symbol .la-fish-symbol__fx-down-in, .la-fish-symbol .la-fish-symbol__fx-eye, .la-fish-symbol .la-fish-symbol__fx-f1, .la-fish-symbol .la-fish-symbol__fx-f2, .la-fish-symbol .la-fish-symbol__fx-f3 { animation: none !important; } }
`

export function FishSymbolIcon({ size = 24, animate, className, ...props }: FishSymbolIconProps) {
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
      className={`la-fish-symbol${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fish-symbol__line" d="M2 16s9-15 20-4C11 23 2 8 2 8" />
      <g className="la-fish-symbol__fx-up">
        <path className="la-fish-symbol__fx-up-in" d="M2 16s9-15 20-4" />
      </g>
      <g className="la-fish-symbol__fx-down">
        <path className="la-fish-symbol__fx-down-in" d="M22 12C11 23 2 8 2 8" />
      </g>
      <circle className="la-fish-symbol__fx-eye" fill="currentColor" stroke="none" cx="12.6" cy="9.7" r="1.2" />
      <circle className="la-fish-symbol__fx-f1" fill="currentColor" stroke="none" cx="20.7" cy="12" r="1.6" />
      <circle className="la-fish-symbol__fx-f2" fill="currentColor" stroke="none" cx="20.7" cy="12" r="1.6" />
      <circle className="la-fish-symbol__fx-f3" fill="currentColor" stroke="none" cx="20.7" cy="12" r="1.6" />
    </svg>
  )
}

export default FishSymbolIcon
