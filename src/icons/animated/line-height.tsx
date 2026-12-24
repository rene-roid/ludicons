import type { SVGProps } from 'react'

export interface LineHeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Head room, please: the lines above and below close in until the A is squashed flat and wide between them; it has
// had enough, stretches up on its toes and pushes floor and ceiling back so hard they bend, and then stands at ease
// again.
const css = `
.la-line-height .la-line-height__fx-bent-top { opacity: 0; }
.la-line-height .la-line-height__fx-bent-bottom { opacity: 0; }
.la-line-height:hover .la-line-height__a, .la-line-height.la-on .la-line-height__a { animation: la-line-height-a 1.2s both; }
.la-line-height:hover .la-line-height__bar, .la-line-height.la-on .la-line-height__bar { animation: la-line-height-bar 1.2s both; }
.la-line-height:hover .la-line-height__top, .la-line-height.la-on .la-line-height__top { animation: la-line-height-top 1.2s both; }
.la-line-height:hover .la-line-height__fx-bent-top, .la-line-height.la-on .la-line-height__fx-bent-top { animation: la-line-height-bent-top 1.2s both; }
.la-line-height:hover .la-line-height__bottom, .la-line-height.la-on .la-line-height__bottom { animation: la-line-height-bottom 1.2s both; }
.la-line-height:hover .la-line-height__fx-bent-bottom, .la-line-height.la-on .la-line-height__fx-bent-bottom { animation: la-line-height-bent-bottom 1.2s both; }
@keyframes la-line-height-a {
  0% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { d: path("m4.8 14.7 6.65-5.2a.6.6 0 0 1 1.094.001L19.2 14.7"); animation-timing-function: linear; }
  36.67% { d: path("m4.8 14.7 6.65-5.2a.6.6 0 0 1 1.094.001L19.2 14.7"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { d: path("m8.8 18.8 2.6-13.4a.6.6 0 0 1 1.2.001L15.2 18.8"); animation-timing-function: linear; }
  61.67% { d: path("m8.8 18.8 2.6-13.4a.6.6 0 0 1 1.2.001L15.2 18.8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); animation-timing-function: linear; }
  100% { d: path("m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16"); }
}
@keyframes la-line-height-bar {
  0% { d: path("M15 14H9"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { d: path("M15.6 12.9H8.4"); animation-timing-function: linear; }
  36.67% { d: path("M15.6 12.9H8.4"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { d: path("M14.2 14.6H9.8"); animation-timing-function: linear; }
  61.67% { d: path("M14.2 14.6H9.8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { d: path("M15 14H9"); animation-timing-function: linear; }
  100% { d: path("M15 14H9"); }
}
@keyframes la-line-height-top {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: translate(0px, 3.3px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translate(0px, 3.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-line-height-bent-top {
  0% { opacity: 0; d: path("M3 3C8 3 9 3 12 3S16 3 21 3"); animation-timing-function: steps(1, end); }
  40.92% { opacity: 1; d: path("M3 3C8 3 9 3 12 3S16 3 21 3"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; d: path("M3 3C8 3 9 1.1 12 1.1S16 3 21 3"); animation-timing-function: linear; }
  61.67% { opacity: 1; d: path("M3 3C8 3 9 1.1 12 1.1S16 3 21 3"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.92% { opacity: 1; d: path("M3 3C8 3 9 3 12 3S16 3 21 3"); animation-timing-function: steps(1, end); }
  75% { opacity: 0; d: path("M3 3C8 3 9 3 12 3S16 3 21 3"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M3 3C8 3 9 3 12 3S16 3 21 3"); }
}
@keyframes la-line-height-bottom {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: translate(0px, -3.3px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translate(0px, -3.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-line-height-bent-bottom {
  0% { opacity: 0; d: path("M3 21C8 21 9 21 12 21S16 21 21 21"); animation-timing-function: steps(1, end); }
  40.92% { opacity: 1; d: path("M3 21C8 21 9 21 12 21S16 21 21 21"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; d: path("M3 21C8 21 9 22.9 12 22.9S16 21 21 21"); animation-timing-function: linear; }
  61.67% { opacity: 1; d: path("M3 21C8 21 9 22.9 12 22.9S16 21 21 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.92% { opacity: 1; d: path("M3 21C8 21 9 21 12 21S16 21 21 21"); animation-timing-function: steps(1, end); }
  75% { opacity: 0; d: path("M3 21C8 21 9 21 12 21S16 21 21 21"); animation-timing-function: steps(1, end); }
  100% { opacity: 0; d: path("M3 21C8 21 9 21 12 21S16 21 21 21"); }
}
@media (prefers-reduced-motion: reduce) { .la-line-height .la-line-height__a, .la-line-height .la-line-height__bar, .la-line-height .la-line-height__top, .la-line-height .la-line-height__fx-bent-top, .la-line-height .la-line-height__bottom, .la-line-height .la-line-height__fx-bent-bottom { animation: none !important; } }
`

export function LineHeightIcon({ size = 24, animate, className, ...props }: LineHeightIconProps) {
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
      className={`la-line-height${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-line-height__bar" d="M15 14H9" />
      <path className="la-line-height__bottom" d="M21 21H3" />
      <path className="la-line-height__top" d="M21 3H3" />
      <path className="la-line-height__a" d="m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      <path className="la-line-height__fx-bent-top" d="M3 3C8 3 9 3 12 3S16 3 21 3" />
      <path className="la-line-height__fx-bent-bottom" d="M3 21C8 21 9 21 12 21S16 21 21 21" />
    </svg>
  )
}

export default LineHeightIcon
