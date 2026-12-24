import { type SVGProps, useId } from 'react'

export interface TreeDeciduousIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A year goes by: in full leaf the crown is solid, then its leaves drop straight down one after another until only
// the bare branches stand there, and in spring it buds and bursts back into leaf from the inside.
const css = `
.la-tree-deciduous .la-tree-deciduous__fx-lobe-0 { opacity: 0; transform-box: view-box; transform-origin: 12px 6px; }
.la-tree-deciduous .la-tree-deciduous__fx-lobe-1 { opacity: 0; transform-box: view-box; transform-origin: 8.6px 9.3px; }
.la-tree-deciduous .la-tree-deciduous__fx-lobe-2 { opacity: 0; transform-box: view-box; transform-origin: 15.4px 9.3px; }
.la-tree-deciduous .la-tree-deciduous__fx-lobe-3 { opacity: 0; transform-box: view-box; transform-origin: 7.8px 15px; }
.la-tree-deciduous .la-tree-deciduous__fx-lobe-4 { opacity: 0; transform-box: view-box; transform-origin: 16.2px 15px; }
.la-tree-deciduous .la-tree-deciduous__fx-lobe-5 { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-tree-deciduous .la-tree-deciduous__fx-fall-0 { opacity: 0; transform-box: view-box; transform-origin: 5.5px 14px; }
.la-tree-deciduous .la-tree-deciduous__fx-fall-1 { opacity: 0; transform-box: view-box; transform-origin: 18.5px 13.5px; }
.la-tree-deciduous .la-tree-deciduous__fx-fall-2 { opacity: 0; transform-box: view-box; transform-origin: 8.7px 8px; }
.la-tree-deciduous .la-tree-deciduous__fx-fall-3 { opacity: 0; transform-box: view-box; transform-origin: 15.3px 7.5px; }
.la-tree-deciduous .la-tree-deciduous__fx-full { opacity: 0; }
.la-tree-deciduous .la-tree-deciduous__fx-twigs { opacity: 0; }
.la-tree-deciduous .la-tree-deciduous__hole { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-tree-deciduous:hover .la-tree-deciduous__hole, .la-tree-deciduous.la-on .la-tree-deciduous__hole { animation: la-tree-deciduous-hole 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__crown, .la-tree-deciduous.la-on .la-tree-deciduous__crown { animation: la-tree-deciduous-crown 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-0, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-0 { animation: la-tree-deciduous-fx-lobe-0 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-1, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-1 { animation: la-tree-deciduous-fx-lobe-1 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-2, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-2 { animation: la-tree-deciduous-fx-lobe-2 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-3, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-3 { animation: la-tree-deciduous-fx-lobe-3 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-4, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-4 { animation: la-tree-deciduous-fx-lobe-4 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-lobe-5, .la-tree-deciduous.la-on .la-tree-deciduous__fx-lobe-5 { animation: la-tree-deciduous-fx-lobe-5 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-fall-0, .la-tree-deciduous.la-on .la-tree-deciduous__fx-fall-0 { animation: la-tree-deciduous-fx-fall-0 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-fall-1, .la-tree-deciduous.la-on .la-tree-deciduous__fx-fall-1 { animation: la-tree-deciduous-fx-fall-1 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-fall-2, .la-tree-deciduous.la-on .la-tree-deciduous__fx-fall-2 { animation: la-tree-deciduous-fx-fall-2 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-fall-3, .la-tree-deciduous.la-on .la-tree-deciduous__fx-fall-3 { animation: la-tree-deciduous-fx-fall-3 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-full, .la-tree-deciduous.la-on .la-tree-deciduous__fx-full { animation: la-tree-deciduous-fx-full 1.1s both; }
.la-tree-deciduous:hover .la-tree-deciduous__fx-twigs, .la-tree-deciduous.la-on .la-tree-deciduous__fx-twigs { animation: la-tree-deciduous-fx-twigs 1.1s both; }
@keyframes la-tree-deciduous-crown {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.56% { opacity: 0; animation-timing-function: steps(1, end); }
  84.92% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-tree-deciduous-fx-lobe-0 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  23.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.71% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  35.79% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  57.14% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.63% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-lobe-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  17.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.37% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  29.44% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  61.9% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-lobe-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.95% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  31.03% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62.7% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.19% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-lobe-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.43% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  21.51% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67.46% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-lobe-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  11.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.81% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  23.89% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  68.25% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.75% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-lobe-5 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  15.87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.78% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  27.86% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  65.08% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.57% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-tree-deciduous-fx-fall-0 {
  0% { opacity: 0; transform: rotate(-30deg); animation-timing-function: steps(1, end); }
  18.25% { opacity: 1; transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  42.06% { opacity: 1; transform: translate(0px, 6px) rotate(-80deg); animation-timing-function: steps(1, end); }
  55.56% { opacity: 1; transform: translate(0px, 6px) rotate(-80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.11% { opacity: 1; transform: translate(0px, 7px) rotate(-80deg) scale(.2); animation-timing-function: steps(1, end); }
  61.19% { opacity: 0; transform: rotate(-30deg); }
  100% { opacity: 0; transform: rotate(-30deg); }
}
@keyframes la-tree-deciduous-fx-fall-1 {
  0% { opacity: 0; transform: rotate(30deg); animation-timing-function: steps(1, end); }
  22.22% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  46.03% { opacity: 1; transform: translate(0px, 6.5px) rotate(80deg); animation-timing-function: steps(1, end); }
  55.56% { opacity: 1; transform: translate(0px, 6.5px) rotate(80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.11% { opacity: 1; transform: translate(0px, 7.5px) rotate(80deg) scale(.2); animation-timing-function: steps(1, end); }
  61.19% { opacity: 0; transform: rotate(30deg); }
  100% { opacity: 0; transform: rotate(30deg); }
}
@keyframes la-tree-deciduous-fx-fall-2 {
  0% { opacity: 0; transform: rotate(-60deg); animation-timing-function: steps(1, end); }
  26.98% { opacity: 1; transform: rotate(-60deg); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  50.79% { opacity: 1; transform: translate(0px, 12px) rotate(-80deg); animation-timing-function: steps(1, end); }
  55.56% { opacity: 1; transform: translate(0px, 12px) rotate(-80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.11% { opacity: 1; transform: translate(0px, 13px) rotate(-80deg) scale(.2); animation-timing-function: steps(1, end); }
  61.19% { opacity: 0; transform: rotate(-60deg); }
  100% { opacity: 0; transform: rotate(-60deg); }
}
@keyframes la-tree-deciduous-fx-fall-3 {
  0% { opacity: 0; transform: rotate(60deg); animation-timing-function: steps(1, end); }
  30.95% { opacity: 1; transform: rotate(60deg); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  54.76% { opacity: 1; transform: translate(0px, 12.5px) rotate(80deg); animation-timing-function: steps(1, end); }
  55.56% { opacity: 1; transform: translate(0px, 12.5px) rotate(80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.11% { opacity: 1; transform: translate(0px, 13.5px) rotate(80deg) scale(.2); animation-timing-function: steps(1, end); }
  61.19% { opacity: 0; transform: rotate(60deg); }
  100% { opacity: 0; transform: rotate(60deg); }
}
@keyframes la-tree-deciduous-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  82.54% { opacity: 1; animation-timing-function: steps(1, end); }
  97.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-tree-deciduous-hole {
  0%, 84.92% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.4%, 100% { transform: none; }
}
@keyframes la-tree-deciduous-fx-twigs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tree-deciduous .la-tree-deciduous__hole, .la-tree-deciduous .la-tree-deciduous__crown, .la-tree-deciduous .la-tree-deciduous__fx-lobe-0, .la-tree-deciduous .la-tree-deciduous__fx-lobe-1, .la-tree-deciduous .la-tree-deciduous__fx-lobe-2, .la-tree-deciduous .la-tree-deciduous__fx-lobe-3, .la-tree-deciduous .la-tree-deciduous__fx-lobe-4, .la-tree-deciduous .la-tree-deciduous__fx-lobe-5, .la-tree-deciduous .la-tree-deciduous__fx-fall-0, .la-tree-deciduous .la-tree-deciduous__fx-fall-1, .la-tree-deciduous .la-tree-deciduous__fx-fall-2, .la-tree-deciduous .la-tree-deciduous__fx-fall-3, .la-tree-deciduous .la-tree-deciduous__fx-full, .la-tree-deciduous .la-tree-deciduous__fx-twigs { animation: none !important; } }
`

export function TreeDeciduousIcon({ size = 24, animate, className, ...props }: TreeDeciduousIconProps) {
  const id = `la-tree-deciduous-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tree-deciduous${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-tree-deciduous__hole" fill="#000" stroke="none" d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z" />
        </mask>
      </defs>
      <path className="la-tree-deciduous__crown" d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z" />
      <path d="M12 19v3" />
      <path className="la-tree-deciduous__fx-twigs" d="M12 19.5V6M12 17 6.5 12.5M12 14l5.5-4M12 11 8.8 7.8" />
      <g fill="currentColor" stroke="none">
        <circle className="la-tree-deciduous__fx-lobe-0" cx="12" cy="6" r="4" />
        <circle className="la-tree-deciduous__fx-lobe-1" cx="8.6" cy="9.3" r="4.4" />
        <circle className="la-tree-deciduous__fx-lobe-2" cx="15.4" cy="9.3" r="4.4" />
        <circle className="la-tree-deciduous__fx-lobe-3" cx="7.8" cy="15" r="5" />
        <circle className="la-tree-deciduous__fx-lobe-4" cx="16.2" cy="15" r="5" />
        <circle className="la-tree-deciduous__fx-lobe-5" cx="12" cy="14" r="5" />
        <path className="la-tree-deciduous__fx-fall-0" d="M5.5 11.6q3 2.4 0 4.8q-3-2.4 0-4.8z" />
        <path className="la-tree-deciduous__fx-fall-1" d="M18.5 11.1q3 2.4 0 4.8q-3-2.4 0-4.8z" />
        <path className="la-tree-deciduous__fx-fall-2" d="M8.7 5.6q3 2.4 0 4.8q-3-2.4 0-4.8z" />
        <path className="la-tree-deciduous__fx-fall-3" d="M15.3 5.1q3 2.4 0 4.8q-3-2.4 0-4.8z" />
      </g>
      <g mask={`url(#${id})`}>
        <path className="la-tree-deciduous__fx-full" fill="currentColor" d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z" />
      </g>
    </svg>
  )
}

export default TreeDeciduousIcon
