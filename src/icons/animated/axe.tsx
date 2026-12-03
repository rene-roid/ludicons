import type { SVGProps } from 'react'

export interface AxeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lumberjack: the axe is heaved back slowly over the shoulder, pivoting in the hand, then hacks down
// and bites into an unseen log a hair past its rest pose. Wood chips fly off the blade and the handle
// judders from the shock before it settles.
const css = `
.la-axe { overflow: visible; }
.la-axe .la-axe__axe { transform-box: view-box; transform-origin: 4.5px 19.5px; }
.la-axe .la-axe__fx-chip-1, .la-axe .la-axe__fx-chip-2, .la-axe .la-axe__fx-chip-3 { transform-box: fill-box; transform-origin: center; opacity: 0; }
.la-axe:hover .la-axe__axe, .la-axe.la-on .la-axe__axe { animation: la-axe-chop 1s both; }
.la-axe:hover .la-axe__fx-chip-1, .la-axe.la-on .la-axe__fx-chip-1 { animation: la-axe-chip-1 1s both; }
.la-axe:hover .la-axe__fx-chip-2, .la-axe.la-on .la-axe__fx-chip-2 { animation: la-axe-chip-2 1s both; }
.la-axe:hover .la-axe__fx-chip-3, .la-axe.la-on .la-axe__fx-chip-3 { animation: la-axe-chip-3 1s both; }
@keyframes la-axe-chop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  33% { transform: rotate(-19.5deg); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  42% { transform: rotate(2deg); animation-timing-function: ease-out; }
  48% { transform: rotate(-1.4deg); animation-timing-function: ease-in-out; }
  55% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(-.5deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(.25deg); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-axe-chip-1 {
  0%, 41% { opacity: 0; transform: none; }
  43% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  58% { opacity: 1; }
  72%, 100% { opacity: 0; transform: translate(2.4px, 1.4px) rotate(70deg); }
}
@keyframes la-axe-chip-2 {
  0%, 42% { opacity: 0; transform: none; }
  44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  60% { opacity: 1; }
  74%, 100% { opacity: 0; transform: translate(.6px, 2.6px) rotate(-60deg); }
}
@keyframes la-axe-chip-3 {
  0%, 42% { opacity: 0; transform: none; }
  44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  59% { opacity: 1; }
  73%, 100% { opacity: 0; transform: translate(1.6px, 2px) rotate(50deg); }
}
@media (prefers-reduced-motion: reduce) { .la-axe .la-axe__axe, .la-axe .la-axe__fx-chip-1, .la-axe .la-axe__fx-chip-2, .la-axe .la-axe__fx-chip-3 { animation: none !important; } }
`

export function AxeIcon({ size = 24, animate, className, ...props }: AxeIconProps) {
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
      className={`la-axe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-axe__axe">
        <path d="m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9" />
        <path d="M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z" />
      </g>
      <path className="la-axe__fx-chip-1" strokeWidth={1.5} d="M22.2 15.8l1.6.7" />
      <path className="la-axe__fx-chip-2" strokeWidth={1.5} d="M19.6 18l.7 1.6" />
      <path className="la-axe__fx-chip-3" strokeWidth={1.5} d="M21.3 17.3l1.2 1.1" />
    </svg>
  )
}

export default AxeIcon
