import { type SVGProps, useId } from 'react'

export interface CakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Make a wish: chocolate icing runs down over the cake, solid as far as the wavy line, and the three candles catch,
// one after another, with big flames; then one breath from the left bends them over and snuffs them out, smoke curls
// up off the wicks, and while it clears the icing is licked off again.
const css = `
.la-cake .la-cake__fx-icing, .la-cake .la-cake__fx-pour, .la-cake .la-cake__fx-flame-1, .la-cake .la-cake__fx-flame-2, .la-cake .la-cake__fx-flame-3, .la-cake .la-cake__fx-smoke-1, .la-cake .la-cake__fx-smoke-2, .la-cake .la-cake__fx-smoke-3 { opacity: 0; }
.la-cake .la-cake__flame-1, .la-cake .la-cake__fx-flame-1 { transform-box: view-box; transform-origin: 7px 5.4px; }
.la-cake .la-cake__flame-2, .la-cake .la-cake__fx-flame-2 { transform-box: view-box; transform-origin: 12px 5.4px; }
.la-cake .la-cake__flame-3, .la-cake .la-cake__fx-flame-3 { transform-box: view-box; transform-origin: 17px 5.4px; }
.la-cake:hover .la-cake__fx-icing, .la-cake.la-on .la-cake__fx-icing { animation: la-cake-show-icing 1.3s both; }
.la-cake:hover .la-cake__fx-pour, .la-cake.la-on .la-cake__fx-pour { animation: la-cake-show-pour 1.3s both; }
.la-cake:hover .la-cake__flame-1, .la-cake.la-on .la-cake__flame-1 { animation: la-cake-flame-1 1.3s both; }
.la-cake:hover .la-cake__flame-2, .la-cake.la-on .la-cake__flame-2 { animation: la-cake-flame-2 1.3s both; }
.la-cake:hover .la-cake__flame-3, .la-cake.la-on .la-cake__flame-3 { animation: la-cake-flame-3 1.3s both; }
.la-cake:hover .la-cake__fx-flame-1, .la-cake.la-on .la-cake__fx-flame-1 { animation: la-cake-show-flame-1 1.3s both; }
.la-cake:hover .la-cake__fx-flame-2, .la-cake.la-on .la-cake__fx-flame-2 { animation: la-cake-show-flame-2 1.3s both; }
.la-cake:hover .la-cake__fx-flame-3, .la-cake.la-on .la-cake__fx-flame-3 { animation: la-cake-show-flame-3 1.3s both; }
.la-cake:hover .la-cake__fx-smoke-1, .la-cake.la-on .la-cake__fx-smoke-1 { animation: la-cake-show-smoke-1 1.3s both; }
.la-cake:hover .la-cake__fx-smoke-2, .la-cake.la-on .la-cake__fx-smoke-2 { animation: la-cake-show-smoke-2 1.3s both; }
.la-cake:hover .la-cake__fx-smoke-3, .la-cake.la-on .la-cake__fx-smoke-3 { animation: la-cake-show-smoke-3 1.3s both; }
@keyframes la-cake-show-icing {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.31% { opacity: 1; animation-timing-function: steps(1, end); }
  95.38%, 100% { opacity: 0; }
}
@keyframes la-cake-show-pour {
  0%, 2.31% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 73.85% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.62%, 100% { transform: translateY(-8px); }
}
@keyframes la-cake-flame-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  15.38% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.46%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cake-flame-2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  19.23% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  83.85% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.31%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cake-flame-3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  23.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  87.69% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.15%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cake-show-flame-1 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  15.38% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { opacity: 1; transform: scale(.9, .82); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.15% { opacity: 1; transform: rotate(62deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { opacity: 1; transform: rotate(74deg) scale(.1); animation-timing-function: steps(1, end); }
  50.08%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-cake-show-flame-2 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  19.23% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.15% { opacity: 1; transform: scale(.9, .82); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { opacity: 1; transform: rotate(62deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.85% { opacity: 1; transform: rotate(74deg) scale(.1); animation-timing-function: steps(1, end); }
  53.92%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-cake-show-flame-3 {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  23.08% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; transform: scale(.9, .82); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.85% { opacity: 1; transform: rotate(62deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.69% { opacity: 1; transform: rotate(74deg) scale(.1); animation-timing-function: steps(1, end); }
  57.77%, 100% { opacity: 0; transform: scale(.35); }
}
@keyframes la-cake-show-smoke-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  50.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  75.46%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-cake-show-smoke-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  54.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  79.31%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-cake-show-smoke-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  58.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  83.15%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-cake .la-cake__fx-icing, .la-cake .la-cake__fx-pour, .la-cake .la-cake__flame-1, .la-cake .la-cake__flame-2, .la-cake .la-cake__flame-3, .la-cake .la-cake__fx-flame-1, .la-cake .la-cake__fx-flame-2, .la-cake .la-cake__fx-flame-3, .la-cake .la-cake__fx-smoke-1, .la-cake .la-cake__fx-smoke-2, .la-cake .la-cake__fx-smoke-3 { animation: none !important; } }
`

export function CakeIcon({ size = 24, animate, className, ...props }: CakeIconProps) {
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
      className={`la-cake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cake-poured-${uid}`}><path className="la-cake__fx-pour" d="M3 10h18v8H3z" /></clipPath>
      </defs>
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" />
      <path d="M12 8v3" />
      <path d="M17 8v3" />
      <g clipPath={`url(#la-cake-poured-${uid})`}><path className="la-cake__fx-icing" fill="currentColor" stroke="none" d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1v-3a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" /></g>
      <path className="la-cake__flame-1" d="M7 4h.01" />
      <path className="la-cake__flame-2" d="M12 4h.01" />
      <path className="la-cake__flame-3" d="M17 4h.01" />
      <path className="la-cake__fx-flame-1" fill="currentColor" stroke="none" d="M7 .6c1.3 1.3 1.9 2.2 1.9 3.1a1.9 1.9 0 0 1-3.8 0C5.1 2.8 5.7 1.9 7 .6z" />
      <path className="la-cake__fx-flame-2" fill="currentColor" stroke="none" d="M12 .6c1.3 1.3 1.9 2.2 1.9 3.1a1.9 1.9 0 0 1-3.8 0C10.1 2.8 10.7 1.9 12 .6z" />
      <path className="la-cake__fx-flame-3" fill="currentColor" stroke="none" d="M17 .6c1.3 1.3 1.9 2.2 1.9 3.1a1.9 1.9 0 0 1-3.8 0C15.1 2.8 15.7 1.9 17 .6z" />
      <path className="la-cake__fx-smoke-1" pathLength={1} d="M7 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
      <path className="la-cake__fx-smoke-2" pathLength={1} d="M12 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
      <path className="la-cake__fx-smoke-3" pathLength={1} d="M17 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
    </svg>
  )
}

export default CakeIcon
