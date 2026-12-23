import type { SVGProps } from 'react'

export interface PizzaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The first slice: it is lifted away from the pizza (the cut edge left behind) and the melted cheese stretches into
// three long strings that snap one after another; the ends shrink back and the slice settles home. The lift leaves
// the frame.
const css = `
.la-pizza { overflow: visible; }
.la-pizza .la-pizza__fx-pie { opacity: 0; }
.la-pizza .la-pizza__fx-string-1 { opacity: 0; transform-box: view-box; transform-origin: 6.5px 18.08px; }
.la-pizza .la-pizza__fx-stub-1 { opacity: 0; transform-box: view-box; transform-origin: 6.5px 12.58px; }
.la-pizza .la-pizza__fx-foot-1 { opacity: 0; transform-box: view-box; transform-origin: 6.5px 18.08px; }
.la-pizza .la-pizza__fx-string-2 { opacity: 0; transform-box: view-box; transform-origin: 11.2px 19.38px; }
.la-pizza .la-pizza__fx-stub-2 { opacity: 0; transform-box: view-box; transform-origin: 11.2px 13.88px; }
.la-pizza .la-pizza__fx-foot-2 { opacity: 0; transform-box: view-box; transform-origin: 11.2px 19.38px; }
.la-pizza .la-pizza__fx-string-3 { opacity: 0; transform-box: view-box; transform-origin: 15.9px 20.69px; }
.la-pizza .la-pizza__fx-stub-3 { opacity: 0; transform-box: view-box; transform-origin: 15.9px 15.19px; }
.la-pizza .la-pizza__fx-foot-3 { opacity: 0; transform-box: view-box; transform-origin: 15.9px 20.69px; }
.la-pizza:hover .la-pizza__slice, .la-pizza.la-on .la-pizza__slice { animation: la-pizza-slice 1.15s both; }
.la-pizza:hover .la-pizza__fx-pie, .la-pizza.la-on .la-pizza__fx-pie { animation: la-pizza-pie 1.15s both; }
.la-pizza:hover .la-pizza__fx-string-1, .la-pizza.la-on .la-pizza__fx-string-1 { animation: la-pizza-string-1 1.15s both; }
.la-pizza:hover .la-pizza__fx-stub-1, .la-pizza.la-on .la-pizza__fx-stub-1 { animation: la-pizza-stub-1 1.15s both; }
.la-pizza:hover .la-pizza__fx-foot-1, .la-pizza.la-on .la-pizza__fx-foot-1 { animation: la-pizza-foot-1 1.15s both; }
.la-pizza:hover .la-pizza__fx-string-2, .la-pizza.la-on .la-pizza__fx-string-2 { animation: la-pizza-string-2 1.15s both; }
.la-pizza:hover .la-pizza__fx-stub-2, .la-pizza.la-on .la-pizza__fx-stub-2 { animation: la-pizza-stub-2 1.15s both; }
.la-pizza:hover .la-pizza__fx-foot-2, .la-pizza.la-on .la-pizza__fx-foot-2 { animation: la-pizza-foot-2 1.15s both; }
.la-pizza:hover .la-pizza__fx-string-3, .la-pizza.la-on .la-pizza__fx-string-3 { animation: la-pizza-string-3 1.15s both; }
.la-pizza:hover .la-pizza__fx-stub-3, .la-pizza.la-on .la-pizza__fx-stub-3 { animation: la-pizza-stub-3 1.15s both; }
.la-pizza:hover .la-pizza__fx-foot-3, .la-pizza.la-on .la-pizza__fx-foot-3 { animation: la-pizza-foot-3 1.15s both; }
@keyframes la-pizza-slice {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36% { transform: translateY(-5.5px); animation-timing-function: steps(1, end); }
  65% { transform: translateY(-5.5px); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  79%, 100% { transform: none; }
}
@keyframes la-pizza-pie {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; }
}
@keyframes la-pizza-string-1 {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pizza-stub-1 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  59.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-pizza-foot-1 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  59.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-pizza-string-2 {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pizza-stub-2 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-pizza-foot-2 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-pizza-string-3 {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  55%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pizza-stub-3 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-pizza-foot-3 {
  0% { opacity: 0; transform: scale(1, 1.3); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: scale(1, 1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-pizza .la-pizza__slice, .la-pizza .la-pizza__fx-pie, .la-pizza .la-pizza__fx-string-1, .la-pizza .la-pizza__fx-stub-1, .la-pizza .la-pizza__fx-foot-1, .la-pizza .la-pizza__fx-string-2, .la-pizza .la-pizza__fx-stub-2, .la-pizza .la-pizza__fx-foot-2, .la-pizza .la-pizza__fx-string-3, .la-pizza .la-pizza__fx-stub-3, .la-pizza .la-pizza__fx-foot-3 { animation: none !important; } }
`

export function PizzaIcon({ size = 24, animate, className, ...props }: PizzaIconProps) {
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
      className={`la-pizza${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pizza__fx-pie" d="M2.8 17.05l18 5" />
      <path className="la-pizza__fx-string-1" fill="currentColor" stroke="none" d="M4.1 12.58H8.9C7.6 12.98 7.3 13.98 7.3 15.33S7.6 17.68 8.9 18.08H4.1C5.4 17.68 5.7 16.68 5.7 15.33S5.4 12.98 4.1 12.58z" />
      <path className="la-pizza__fx-stub-1" fill="currentColor" stroke="none" d="M4.6 12.58H8.4C7.2 13.48 7.3 15.28 6.5 15.28S5.8 13.48 4.6 12.58z" />
      <path className="la-pizza__fx-foot-1" fill="currentColor" stroke="none" d="M4.6 18.08H8.4C7.2 17.18 7.3 15.88 6.5 15.88S5.8 17.18 4.6 18.08z" />
      <path className="la-pizza__fx-string-2" fill="currentColor" stroke="none" d="M8.8 13.88H13.6C12.3 14.28 12 15.28 12 16.63S12.3 18.98 13.6 19.38H8.8C10.1 18.98 10.4 17.98 10.4 16.63S10.1 14.28 8.8 13.88z" />
      <path className="la-pizza__fx-stub-2" fill="currentColor" stroke="none" d="M9.3 13.88H13.1C11.9 14.78 12 16.58 11.2 16.58S10.5 14.78 9.3 13.88z" />
      <path className="la-pizza__fx-foot-2" fill="currentColor" stroke="none" d="M9.3 19.38H13.1C11.9 18.48 12 17.18 11.2 17.18S10.5 18.48 9.3 19.38z" />
      <path className="la-pizza__fx-string-3" fill="currentColor" stroke="none" d="M13.5 15.19H18.3C17 15.59 16.7 16.59 16.7 17.94S17 20.29 18.3 20.69H13.5C14.8 20.29 15.1 19.29 15.1 17.94S14.8 15.59 13.5 15.19z" />
      <path className="la-pizza__fx-stub-3" fill="currentColor" stroke="none" d="M14 15.19H17.8C16.6 16.09 16.7 17.89 15.9 17.89S15.2 16.09 14 15.19z" />
      <path className="la-pizza__fx-foot-3" fill="currentColor" stroke="none" d="M14 20.69H17.8C16.6 19.79 16.7 18.49 15.9 18.49S15.2 19.79 14 20.69z" />
      <g className="la-pizza__slice">
        <path d="m12 14-1 1" />
        <path d="m13.75 18.25-1.25 1.42" />
        <path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" />
        <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" />
        <path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />
      </g>
    </svg>
  )
}

export default PizzaIcon
