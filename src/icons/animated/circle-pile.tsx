import type { SVGProps } from 'react'

export interface CirclePileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Break! A solid cue ball lines up, smashes into the top of the rack and bounces off as the balls fly apart in every
// direction; they hang there, then roll back together into a neat pile. The balls leave the frame for a moment on
// purpose.
const css = `
.la-circle-pile { overflow: visible; }
.la-circle-pile .la-circle-pile__fx-cue-dot { transform-origin: 0 0; }
.la-circle-pile .la-circle-pile__fx-cue { opacity: 0; }
.la-circle-pile:hover .la-circle-pile__top, .la-circle-pile.la-on .la-circle-pile__top { animation: la-circle-pile-top 1.2s both; }
.la-circle-pile:hover .la-circle-pile__right, .la-circle-pile.la-on .la-circle-pile__right { animation: la-circle-pile-right 1.2s both; }
.la-circle-pile:hover .la-circle-pile__left, .la-circle-pile.la-on .la-circle-pile__left { animation: la-circle-pile-left 1.2s both; }
.la-circle-pile:hover .la-circle-pile__low-a, .la-circle-pile.la-on .la-circle-pile__low-a { animation: la-circle-pile-low-a 1.2s both; }
.la-circle-pile:hover .la-circle-pile__low-b, .la-circle-pile.la-on .la-circle-pile__low-b { animation: la-circle-pile-low-b 1.2s both; }
.la-circle-pile:hover .la-circle-pile__low-c, .la-circle-pile.la-on .la-circle-pile__low-c { animation: la-circle-pile-low-c 1.2s both; }
.la-circle-pile:hover .la-circle-pile__fx-cue, .la-circle-pile.la-on .la-circle-pile__fx-cue { animation: la-circle-pile-cue 1.2s both, la-circle-pile-cue-show 1.2s both; }
.la-circle-pile:hover .la-circle-pile__fx-cue-dot, .la-circle-pile.la-on .la-circle-pile__fx-cue-dot { animation: la-circle-pile-cue-dot 1.2s both; }
@keyframes la-circle-pile-top {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(6.5px, -4.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-circle-pile-right {
  0% { transform: none; animation-timing-function: linear; }
  26.25% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(7.5px, -1.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  81.67%, 100% { transform: none; }
}
@keyframes la-circle-pile-left {
  0% { transform: none; animation-timing-function: linear; }
  26.25% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(-3.4px, 0.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  83.33%, 100% { transform: none; }
}
@keyframes la-circle-pile-low-a {
  0% { transform: none; animation-timing-function: linear; }
  28.33% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(-4.4px, 2.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-circle-pile-low-b {
  0% { transform: none; animation-timing-function: linear; }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(1px, 4.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-circle-pile-low-c {
  0% { transform: none; animation-timing-function: linear; }
  28.33% { transform: none; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  50.83% { transform: translate(5.2px, 3.4px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88.33%, 100% { transform: none; }
}
@keyframes la-circle-pile-cue {
  0% { transform: translate(3.4px, 4.4px); animation-timing-function: linear; }
  6.67% { transform: translate(3.4px, 4.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5% { transform: translate(1.6px, 3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translate(7.2px, 5.4px); animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  46.67%, 100% { transform: translate(1.2px, 1.4px); }
}
@keyframes la-circle-pile-cue-dot {
  0% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { transform: none; animation-timing-function: linear; }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: scale(0.15); }
}
@keyframes la-circle-pile-cue-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pile .la-circle-pile__top, .la-circle-pile .la-circle-pile__right, .la-circle-pile .la-circle-pile__left, .la-circle-pile .la-circle-pile__low-a, .la-circle-pile .la-circle-pile__low-b, .la-circle-pile .la-circle-pile__low-c, .la-circle-pile .la-circle-pile__fx-cue, .la-circle-pile .la-circle-pile__fx-cue-dot { animation: none !important; } }
`

export function CirclePileIcon({ size = 24, animate, className, ...props }: CirclePileIconProps) {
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
      className={`la-circle-pile${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-pile__top" cx="12" cy="5" r="2" />
      <circle className="la-circle-pile__right" cx="16" cy="12" r="2" />
      <circle className="la-circle-pile__left" cx="8" cy="12" r="2" />
      <circle className="la-circle-pile__low-a" cx="4" cy="19" r="2" />
      <circle className="la-circle-pile__low-b" cx="12" cy="19" r="2" />
      <circle className="la-circle-pile__low-c" cx="20" cy="19" r="2" />
      <g className="la-circle-pile__fx-cue">
        <circle className="la-circle-pile__fx-cue-dot" cx="0" cy="0" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CirclePileIcon
