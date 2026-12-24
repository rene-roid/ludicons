import { type SVGProps, useId } from 'react'

export interface ServerPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more server: the top rack is lifted off, and a new one drops into its place with a thud as the plus is pressed
// in; it comes on solid, wakes the one below it, and their lights blink at each other.
const css = `
.la-server-plus { overflow: visible; }
.la-server-plus__fx-on { opacity: 0; }
.la-server-plus__fx-lift, .la-server-plus__fx-new { opacity: 0; }
.la-server-plus:hover .la-server-plus__stack, .la-server-plus.la-on .la-server-plus__stack { animation: la-server-plus-stack 1.2s both; }
.la-server-plus:hover .la-server-plus__top, .la-server-plus.la-on .la-server-plus__top { animation: la-server-plus-top 1.2s both; }
.la-server-plus:hover .la-server-plus__fx-lift, .la-server-plus.la-on .la-server-plus__fx-lift { animation: la-server-plus-lift 1.2s both; }
.la-server-plus:hover .la-server-plus__fx-new, .la-server-plus.la-on .la-server-plus__fx-new { animation: la-server-plus-new 1.2s both; }
.la-server-plus:hover .la-server-plus__fx-on, .la-server-plus.la-on .la-server-plus__fx-on { animation: la-server-plus-on 1.2s both; }
.la-server-plus:hover .la-server-plus__led1, .la-server-plus.la-on .la-server-plus__led1 { animation: la-server-plus-led1 1.2s both; }
.la-server-plus:hover .la-server-plus__load1, .la-server-plus.la-on .la-server-plus__load1 { animation: la-server-plus-load1 1.2s both; }
.la-server-plus:hover .la-server-plus__load2, .la-server-plus.la-on .la-server-plus__load2 { animation: la-server-plus-load2 1.2s both; }
.la-server-plus:hover .la-server-plus__a, .la-server-plus.la-on .la-server-plus__a { animation: la-server-plus-a 1.2s both; }
.la-server-plus:hover .la-server-plus__b, .la-server-plus.la-on .la-server-plus__b { animation: la-server-plus-b 1.2s both; }
.la-server-plus:hover .la-server-plus__led2, .la-server-plus.la-on .la-server-plus__led2 { animation: la-server-plus-led2 1.2s both; }
.la-server-plus:hover .la-server-plus__plus, .la-server-plus.la-on .la-server-plus__plus { animation: la-server-plus-plus 1.2s both; }
@keyframes la-server-plus-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-plus-top {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-plus-lift {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { opacity: 1; transform: translate(0px, -14px); }
  25% { opacity: 0; transform: translate(0px, -17px); }
  100% { opacity: 0; transform: translate(0px, -17px); }
}
@keyframes la-server-plus-new {
  0% { opacity: 0; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-server-plus-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  94% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-plus-led1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  78% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-plus-load1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-plus-load2 {
  0% { transform: translateY(-10px); animation-timing-function: steps(1, end); }
  50% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: none; }
  82% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(23px, 0px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-plus-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  54.5% { opacity: 0; animation-timing-function: steps(1, end); }
  61% { opacity: 1; animation-timing-function: steps(1, end); }
  67.5% { opacity: 0; animation-timing-function: steps(1, end); }
  74% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-plus-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  54.5% { opacity: 1; animation-timing-function: steps(1, end); }
  61% { opacity: 0; animation-timing-function: steps(1, end); }
  67.5% { opacity: 1; animation-timing-function: steps(1, end); }
  74% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-plus-led2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { transform: translateY(-2px); }
  32% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server-plus .la-server-plus__stack, .la-server-plus .la-server-plus__top, .la-server-plus .la-server-plus__fx-lift, .la-server-plus .la-server-plus__fx-new, .la-server-plus .la-server-plus__fx-on, .la-server-plus .la-server-plus__led1, .la-server-plus .la-server-plus__load1, .la-server-plus .la-server-plus__load2, .la-server-plus .la-server-plus__a, .la-server-plus .la-server-plus__b, .la-server-plus .la-server-plus__led2, .la-server-plus .la-server-plus__plus { animation: none !important; } }
`

export function ServerPlusIcon({ size = 24, animate, className, ...props }: ServerPlusIconProps) {
  const id = `la-server-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect className="la-server-plus__load1" x="0" y="0" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-bottom`}><rect className="la-server-plus__load2" x="0" y="12" width="24" height="12" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-server-plus__a" cx="6" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__b" cx="10" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__a" cx="14" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__b" cx="18" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__b" cx="6" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__a" cx="10" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-plus__b" cx="14" cy="18" r="1.3" fill="#000" stroke="none" />
          <path className="la-server-plus__plus" d="M16 12h6M19 9v6" stroke="#000" strokeWidth={6} />
        </mask>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-server-plus__plus" d="M16 12h6M19 9v6" stroke="#000" strokeWidth={6} />
        </mask>
        <mask id={`${id}-holes`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-server-plus__fx-new" d="M6 6h.01M10 6h.01M14 6h.01M18 6h.01" stroke="#000" strokeWidth={2.6} />
        </mask>
      </defs>
      <g className="la-server-plus__stack">
        <g className="la-server-plus__top">
          <path d="M12.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" />
        </g>
        <path className="la-server-plus__led1" d="M6 6h.01" />
        <path d="M22 18v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h8.5" />
        <path className="la-server-plus__led2" d="M6 18h.01" />
        <g mask={`url(#${id}-face)`}>
          <g clipPath={`url(#${id}-top)`}><path className="la-server-plus__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
          <g clipPath={`url(#${id}-bottom)`}><path className="la-server-plus__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></g>
        </g>
      </g>
      <g mask={`url(#${id}-away)`}>
        <path className="la-server-plus__fx-lift" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM6 6h.01" />
        <g mask={`url(#${id}-holes)`}><path className="la-server-plus__fx-new" fill="currentColor" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
      </g>
      <g className="la-server-plus__plus">
        <path d="M16 12h6" />
        <path d="M19 9v6" />
      </g>
    </svg>
  )
}

export default ServerPlusIcon
