import type { SVGProps } from 'react'

export interface LaptopMinimalXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not this one: the X is drawn back as the lid claps shut; the laptop is opened again and the X is struck
// across its screen in two strokes, each one knocking it down a little. Pieces stand in for the screen while it
// folds, as in laptop-minimal: the top edge slides and the sides shorten with it.
const css = `
.la-laptop-minimal-x .la-laptop-minimal-x__fx-top, .la-laptop-minimal-x .la-laptop-minimal-x__fx-side, .la-laptop-minimal-x .la-laptop-minimal-x__fx-shut, .la-laptop-minimal-x .la-laptop-minimal-x__fx-foot { opacity: 0; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__screen, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__screen { animation: la-laptop-minimal-x-hand-over .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__fx-top, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__fx-top { animation: la-laptop-minimal-x-fold .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__fx-side, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__fx-side { animation: la-laptop-minimal-x-sides .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__fx-foot, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__fx-foot { animation: la-laptop-minimal-x-foot .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__fx-shut, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__fx-shut { animation: la-laptop-minimal-x-shut .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__one, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__one { animation: la-laptop-minimal-x-first .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__two, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__two { animation: la-laptop-minimal-x-second .95s both; }
.la-laptop-minimal-x:hover .la-laptop-minimal-x__laptop, .la-laptop-minimal-x.la-on .la-laptop-minimal-x__laptop { animation: la-laptop-minimal-x-knock .95s both; }
@keyframes la-laptop-minimal-x-hand-over {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.53%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-x-fold {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  4.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  20.11% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.53%, 100% { opacity: 0; transform: none; }
}
@keyframes la-laptop-minimal-x-sides {
  0% { opacity: 1; stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.21% { opacity: 1; stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  20.11% { opacity: 0; stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  50% { opacity: 1; stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50.53%, 100% { opacity: 0; stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-x-foot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; animation-timing-function: steps(1, end); }
  50.53%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-x-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  27.37%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-x-first {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  11.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  52.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  62.11%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-x-second {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  11.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  67.37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  76.84%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-x-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  26.32% { transform: none; animation-timing-function: steps(1, end); }
  61.58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.37% { transform: none; animation-timing-function: steps(1, end); }
  76.32% { transform: translateY(1px); animation-timing-function: linear; }
  81.05% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal-x .la-laptop-minimal-x__screen, .la-laptop-minimal-x .la-laptop-minimal-x__fx-top, .la-laptop-minimal-x .la-laptop-minimal-x__fx-side, .la-laptop-minimal-x .la-laptop-minimal-x__fx-foot, .la-laptop-minimal-x .la-laptop-minimal-x__fx-shut, .la-laptop-minimal-x .la-laptop-minimal-x__one, .la-laptop-minimal-x .la-laptop-minimal-x__two, .la-laptop-minimal-x .la-laptop-minimal-x__laptop { animation: none !important; } }
`

export function LaptopMinimalXIcon({ size = 24, animate, className, ...props }: LaptopMinimalXIconProps) {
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
      className={`la-laptop-minimal-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-laptop-minimal-x__laptop">
        <path className="la-laptop-minimal-x__two" pathLength={1} d="m10 8 4 4" />
        <path className="la-laptop-minimal-x__one" pathLength={1} d="m14 8-4 4" />
        <path d="M2 20h20" />
        <rect className="la-laptop-minimal-x__screen" x="3" y="4" width="18" height="12" rx="2" />
        <path className="la-laptop-minimal-x__fx-top" d="M3 6.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.5" />
        <path className="la-laptop-minimal-x__fx-side" pathLength={8} d="M3 14V6" />
        <path className="la-laptop-minimal-x__fx-side" pathLength={8} d="M21 14V6" />
        <path className="la-laptop-minimal-x__fx-foot" d="M3 14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-laptop-minimal-x__fx-shut" d="M4 18h16" />
      </g>
    </svg>
  )
}

export default LaptopMinimalXIcon
