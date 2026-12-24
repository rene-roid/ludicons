import { useId, type SVGProps } from 'react'

export interface GeorgianLariIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting money: the arch closes into the window of a note counter and the two keys pull up out of it; they click, left,
// right, and the count jumps up, 1, 2, and when both go down together it hits 5 lari and the whole window lights up solid.
const css = `
.la-georgian-lari .la-georgian-lari__fx-shut, .la-georgian-lari .la-georgian-lari__fx-one, .la-georgian-lari .la-georgian-lari__fx-two, .la-georgian-lari .la-georgian-lari__fx-five { opacity: 0; }
.la-georgian-lari .la-georgian-lari__fx-one-in, .la-georgian-lari .la-georgian-lari__fx-two-in { transform-box: view-box; transform-origin: 12px 13px; }
.la-georgian-lari .la-georgian-lari__fx-five-in { opacity: 1; transform-box: view-box; transform-origin: 12px 13px; }
.la-georgian-lari:hover .la-georgian-lari__key-l, .la-georgian-lari.la-on .la-georgian-lari__key-l { animation: la-georgian-lari-key-l 1.2s both; }
.la-georgian-lari:hover .la-georgian-lari__key-r, .la-georgian-lari.la-on .la-georgian-lari__key-r { animation: la-georgian-lari-key-r 1.2s both; }
.la-georgian-lari:hover .la-georgian-lari__fx-shut, .la-georgian-lari.la-on .la-georgian-lari__fx-shut { animation: la-georgian-lari-fx-shut 1.2s steps(1, end) both; }
.la-georgian-lari:hover .la-georgian-lari__fx-shut-in, .la-georgian-lari.la-on .la-georgian-lari__fx-shut-in { animation: la-georgian-lari-fx-shut-in 1.2s both; }
.la-georgian-lari:hover .la-georgian-lari__fx-one, .la-georgian-lari.la-on .la-georgian-lari__fx-one { animation: la-georgian-lari-fx-one 1.2s steps(1, end) both; }
.la-georgian-lari:hover .la-georgian-lari__fx-two, .la-georgian-lari.la-on .la-georgian-lari__fx-two { animation: la-georgian-lari-fx-two 1.2s steps(1, end) both; }
.la-georgian-lari:hover .la-georgian-lari__fx-five, .la-georgian-lari.la-on .la-georgian-lari__fx-five { animation: la-georgian-lari-fx-five 1.2s steps(1, end) both; }
.la-georgian-lari:hover .la-georgian-lari__fx-one-in, .la-georgian-lari.la-on .la-georgian-lari__fx-one-in { animation: la-georgian-lari-fx-one-in 1.2s both; }
.la-georgian-lari:hover .la-georgian-lari__fx-two-in, .la-georgian-lari.la-on .la-georgian-lari__fx-two-in { animation: la-georgian-lari-fx-two-in 1.2s both; }
.la-georgian-lari:hover .la-georgian-lari__fx-five-in, .la-georgian-lari.la-on .la-georgian-lari__fx-five-in { animation: la-georgian-lari-fx-five-in 1.2s both; }
@keyframes la-georgian-lari-key-l {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  10% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  19.17% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  51.67% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.83% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  60.83% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  80.83% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-georgian-lari-key-r {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  30.83% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  40% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  51.67% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.83% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  60.83% { transform: translateY(1.4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  80.83% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-georgian-lari-fx-shut {
  0% { opacity: 0; }
  1.67% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-georgian-lari-fx-shut-in {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  1.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@keyframes la-georgian-lari-fx-one {
  0% { opacity: 0; }
  14.17% { opacity: 1; }
  35%, 100% { opacity: 0; }
}
@keyframes la-georgian-lari-fx-two {
  0% { opacity: 0; }
  35% { opacity: 1; }
  55.83%, 100% { opacity: 0; }
}
@keyframes la-georgian-lari-fx-five {
  0% { opacity: 0; }
  55.83% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-georgian-lari-fx-one-in {
  0% { transform: scale(.55); animation-timing-function: steps(1, end); }
  14.17% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5%, 100% { transform: none; }
}
@keyframes la-georgian-lari-fx-two-in {
  0% { transform: scale(.55); animation-timing-function: steps(1, end); }
  35% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33%, 100% { transform: none; }
}
@keyframes la-georgian-lari-fx-five-in {
  0% { transform: scale(.55); animation-timing-function: steps(1, end); }
  55.83% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-georgian-lari .la-georgian-lari__key-l, .la-georgian-lari .la-georgian-lari__key-r, .la-georgian-lari .la-georgian-lari__fx-shut, .la-georgian-lari .la-georgian-lari__fx-shut-in, .la-georgian-lari .la-georgian-lari__fx-one, .la-georgian-lari .la-georgian-lari__fx-two, .la-georgian-lari .la-georgian-lari__fx-five, .la-georgian-lari .la-georgian-lari__fx-one-in, .la-georgian-lari .la-georgian-lari__fx-two-in, .la-georgian-lari .la-georgian-lari__fx-five-in { animation: none !important; } }
`

export function GeorgianLariIcon({ size = 24, animate, className, ...props }: GeorgianLariIconProps) {
  const id = `la-georgian-lari-${useId().replace(/\W/g, '')}`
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
      className={`la-georgian-lari${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-count`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-georgian-lari__fx-five-in" stroke="#000" d="M14.2 9.4h-3.8l-.4 3.4h2a1.9 1.9 0 0 1 0 3.8H9.8" />
        </mask>
      </defs>
      <path className="la-georgian-lari__key-l" pathLength={1} d="M10 10V3" />
      <path className="la-georgian-lari__key-r" pathLength={1} d="M14 10V3" />
      <path d="M19 13a7 7 0 1 0-7 7" />
      <path d="M5 20h14" />
      <g className="la-georgian-lari__fx-shut"><path className="la-georgian-lari__fx-shut-in" pathLength={1} d="M19 13a7 7 0 0 1-7 7" /></g>
      <g className="la-georgian-lari__fx-one"><path className="la-georgian-lari__fx-one-in" d="m10.4 11.2 2-1.7v7" /></g>
      <g className="la-georgian-lari__fx-two"><path className="la-georgian-lari__fx-two-in" d="M9.9 11.4a2.1 2.1 0 1 1 3.8 1.3l-3.8 3.8h4.4" /></g>
      <g className="la-georgian-lari__fx-five"><circle className="la-georgian-lari__fx-five-art" mask={`url(#${id}-count)`} cx="12" cy="13" r="7" fill="currentColor" /></g>
    </svg>
  )
}

export default GeorgianLariIcon
