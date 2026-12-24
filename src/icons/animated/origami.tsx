import { type SVGProps } from 'react'

export interface OrigamiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paper with a coloured side: one after another the folds of the crane, its head, its body and its tail, are
// turned over their creases to the dark side, and turned back in the same order.
const css = `
.la-origami .la-origami__fx-dark { opacity: 0; }
.la-origami .la-origami__head { transform-box: view-box; transform-origin: 13.7px 6.06px; }
.la-origami .la-origami__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-origami .la-origami__tail { transform-box: view-box; transform-origin: 10px 19px; }
.la-origami:hover .la-origami__head, .la-origami.la-on .la-origami__head { animation: la-origami-head 1.1s both; }
.la-origami:hover .la-origami__body, .la-origami.la-on .la-origami__body { animation: la-origami-body 1.1s both; }
.la-origami:hover .la-origami__tail, .la-origami.la-on .la-origami__tail { animation: la-origami-tail 1.1s both; }
.la-origami:hover .la-origami__fx-dark, .la-origami.la-on .la-origami__fx-dark { animation: la-origami-dark 1.1s both; }
@keyframes la-origami-head {
  0%, 2% { transform: rotate(60.6deg) scaleY(0) rotate(-60.6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 44% { transform: rotate(60.6deg) scaleY(1) rotate(-60.6deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68%, 98% { transform: rotate(60.6deg) scaleY(0) rotate(-60.6deg); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-origami-body {
  0%, 14% { transform: rotate(45deg) scaleY(0) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 56% { transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 98% { transform: rotate(45deg) scaleY(0) rotate(-45deg); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-origami-tail {
  0%, 28% { transform: rotate(45deg) scaleY(0) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 70% { transform: rotate(45deg) scaleY(1) rotate(-45deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 98% { transform: rotate(45deg) scaleY(0) rotate(-45deg); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-origami-dark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-origami .la-origami__head, .la-origami .la-origami__body, .la-origami .la-origami__tail, .la-origami .la-origami__fx-dark { animation: none !important; } }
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
      <g className="la-origami__head">
        <path className="la-origami__fx-dark" fill="currentColor" stroke="none" d="M12.2 3.4 13 3h6.3l.65 1.76-4.7 4.02z" />
      </g>
      <g className="la-origami__body">
        <path className="la-origami__fx-dark" fill="currentColor" stroke="none" d="M4 6.4l1.7-.7L20 20l-1.4 1H12l-7.4-7.4-.6-1.4z" />
      </g>
      <g className="la-origami__tail">
        <path className="la-origami__fx-dark" fill="currentColor" stroke="none" d="M8 17l4 4H6.35L3.25 18.8 3.9 17z" />
      </g>
      <path d="M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025" />
      <path d="m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009" />
      <path d="m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027" />
    </svg>
  )
}

export default OrigamiIcon
