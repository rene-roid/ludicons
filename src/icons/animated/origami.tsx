import type { SVGProps } from 'react'

export interface OrigamiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Folding the crane: it springs open into a flat square sheet with a crease, the top half folds over along the
// crease with its coloured side up, the corner folds up behind it, and there is the crane, its head flicking out
// last.
const css = `
.la-origami .la-origami__fx-sheet, .la-origami .la-origami__fx-flap, .la-origami .la-origami__fx-tri, .la-origami .la-origami__fx-wing, .la-origami .la-origami__fx-corner { opacity: 0; }
.la-origami .la-origami__fx-flap, .la-origami .la-origami__fx-tri { transform-box: view-box; transform-origin: 12px 12px; }
.la-origami .la-origami__fx-corner { transform-box: view-box; transform-origin: 8px 16px; }
.la-origami .la-origami__neck { transform-box: view-box; transform-origin: 13.7px 6px; }
.la-origami:hover .la-origami__crane, .la-origami.la-on .la-origami__crane { animation: la-origami-crane 1.2s steps(1, end) both; }
.la-origami:hover .la-origami__fx-sheet, .la-origami.la-on .la-origami__fx-sheet { animation: la-origami-fx-sheet 1.2s steps(1, end) both; }
.la-origami:hover .la-origami__fx-flap, .la-origami.la-on .la-origami__fx-flap { animation: la-origami-fx-flap 1.2s both; }
.la-origami:hover .la-origami__fx-tri, .la-origami.la-on .la-origami__fx-tri { animation: la-origami-fx-tri 1.2s both; }
.la-origami:hover .la-origami__fx-wing, .la-origami.la-on .la-origami__fx-wing { animation: la-origami-fx-wing 1.2s steps(1, end) both; }
.la-origami:hover .la-origami__fx-corner, .la-origami.la-on .la-origami__fx-corner { animation: la-origami-fx-corner 1.2s both; }
.la-origami:hover .la-origami__neck, .la-origami.la-on .la-origami__neck { animation: la-origami-neck 1.2s both; }
@keyframes la-origami-crane { 0% { opacity: 1; } 6% { opacity: 0; } 68%, 100% { opacity: 1; } }
@keyframes la-origami-fx-sheet { 0% { opacity: 0; } 6% { opacity: 1; } 43%, 100% { opacity: 0; } }
@keyframes la-origami-fx-flap {
  0% { opacity: 0; transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: rotate(45deg) scaleY(1) rotate(-45deg); }
  23% { opacity: 1; transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { opacity: 1; transform: rotate(45deg) scaleY(0.02) rotate(-45deg); animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: rotate(45deg) scaleY(0.02) rotate(-45deg); }
  100% { opacity: 0; transform: rotate(45deg) scaleY(0.02) rotate(-45deg); }
}
@keyframes la-origami-fx-tri {
  0% { opacity: 0; transform: rotate(45deg) scaleY(0.02) rotate(-45deg); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: rotate(45deg) scaleY(0.02) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: rotate(45deg) scaleY(-1) rotate(-45deg); }
  44% { opacity: 1; transform: rotate(45deg) scaleY(-1) rotate(-45deg); animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: rotate(45deg) scaleY(-1) rotate(-45deg); }
  100% { opacity: 0; transform: rotate(45deg) scaleY(-1) rotate(-45deg); }
}
@keyframes la-origami-fx-wing { 0% { opacity: 0; } 43% { opacity: 1; } 68%, 100% { opacity: 0; } }
@keyframes la-origami-fx-corner {
  0% { opacity: 0; transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: rotate(45deg) scaleY(1) rotate(-45deg); }
  48% { opacity: 1; transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57% { opacity: 1; transform: rotate(45deg) scaleY(0) rotate(-45deg); animation-timing-function: steps(1, end); }
  57.1% { opacity: 0; transform: rotate(45deg) scaleY(0) rotate(-45deg); }
  100% { opacity: 0; transform: rotate(45deg) scaleY(0) rotate(-45deg); }
}
@keyframes la-origami-neck {
  0% { transform: none; }
  67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: rotate(61deg) scaleY(0.35) rotate(-61deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-origami .la-origami__crane, .la-origami .la-origami__fx-sheet, .la-origami .la-origami__fx-flap, .la-origami .la-origami__fx-tri, .la-origami .la-origami__fx-wing, .la-origami .la-origami__fx-corner, .la-origami .la-origami__neck { animation: none !important; } }
`

export function OrigamiIcon({ size = 24, animate, className, ...props }: OrigamiIconProps) {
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
      className={`la-origami${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-origami__crane">
        <path className="la-origami__neck" d="M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025" />
        <path d="m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009" />
        <path d="m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027" />
      </g>
      <path className="la-origami__fx-sheet" d="M4 4v16h16z" />
      <path className="la-origami__fx-flap" d="M4 4h16v16z" />
      <path className="la-origami__fx-tri" fill="currentColor" d="M4 4h16v16z" />
      <path className="la-origami__fx-wing" fill="currentColor" d="M4 4l16 16h-8l-8-8z" />
      <path className="la-origami__fx-corner" fill="currentColor" d="M4 12v8h8z" />
    </svg>
  )
}

export default OrigamiIcon
