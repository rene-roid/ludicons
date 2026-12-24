import type { SVGProps } from 'react'

export interface LinkBrokenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Overloaded: the two links are hooked together again and the chain is pulled, harder and harder, trembling, the pin
// stretching thinner and thinner until it snaps: the links fly apart, the torn ends whip back
// into them and the crack flashes on all sides.
const css = `
.la-link-broken { overflow: visible; }
.la-link-broken .la-link-broken__fx-pin, .la-link-broken .la-link-broken__fx-ends { opacity: 0; }
.la-link-broken:hover .la-link-broken__up, .la-link-broken.la-on .la-link-broken__up { animation: la-link-broken-up 1.2s both; }
.la-link-broken:hover .la-link-broken__low, .la-link-broken.la-on .la-link-broken__low { animation: la-link-broken-low 1.2s both; }
.la-link-broken:hover .la-link-broken__ticks, .la-link-broken.la-on .la-link-broken__ticks { animation: la-link-broken-ticks 1.2s steps(1, end) both; }
.la-link-broken:hover .la-link-broken__t, .la-link-broken.la-on .la-link-broken__t { animation: la-link-broken-t 1.2s both; }
.la-link-broken:hover .la-link-broken__l, .la-link-broken.la-on .la-link-broken__l { animation: la-link-broken-l 1.2s both; }
.la-link-broken:hover .la-link-broken__b, .la-link-broken.la-on .la-link-broken__b { animation: la-link-broken-b 1.2s both; }
.la-link-broken:hover .la-link-broken__r, .la-link-broken.la-on .la-link-broken__r { animation: la-link-broken-r 1.2s both; }
.la-link-broken:hover .la-link-broken__fx-pin, .la-link-broken.la-on .la-link-broken__fx-pin { animation: la-link-broken-fx-pin 1.2s steps(1, end) both; }
.la-link-broken:hover .la-link-broken__fx-pin-in, .la-link-broken.la-on .la-link-broken__fx-pin-in { animation: la-link-broken-fx-pin-in 1.2s both; }
.la-link-broken:hover .la-link-broken__fx-ends, .la-link-broken.la-on .la-link-broken__fx-ends { animation: la-link-broken-fx-ends 1.2s steps(1, end) both; }
.la-link-broken:hover .la-link-broken__end-u, .la-link-broken.la-on .la-link-broken__end-u { animation: la-link-broken-end-u 1.2s both; }
.la-link-broken:hover .la-link-broken__end-l, .la-link-broken.la-on .la-link-broken__end-l { animation: la-link-broken-end-l 1.2s both; }
@keyframes la-link-broken-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translate(-0.7px, 0.7px); animation-timing-function: steps(1, end); }
  19.17% { transform: translate(-0.7px, 0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(0.9px, -0.9px); animation-timing-function: linear; }
  29.17% { transform: translate(0.6px, -0.6px); animation-timing-function: linear; }
  32.5% { transform: translate(1.1px, -1.1px); animation-timing-function: linear; }
  35.83% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  39.17% { transform: translate(1.4px, -1.4px); animation-timing-function: linear; }
  42.5% { transform: translate(1.1px, -1.1px); animation-timing-function: linear; }
  45.83% { transform: translate(1.8px, -1.8px); animation-timing-function: linear; }
  49.17% { transform: translate(1.5px, -1.5px); animation-timing-function: linear; }
  53.33% { transform: translate(2px, -2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: translate(3.2px, -3.2px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(3.2px, -3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translate(0.7px, -0.7px); animation-timing-function: steps(1, end); }
  19.17% { transform: translate(0.7px, -0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(-0.9px, 0.9px); animation-timing-function: linear; }
  29.17% { transform: translate(-0.6px, 0.6px); animation-timing-function: linear; }
  32.5% { transform: translate(-1.1px, 1.1px); animation-timing-function: linear; }
  35.83% { transform: translate(-0.8px, 0.8px); animation-timing-function: linear; }
  39.17% { transform: translate(-1.4px, 1.4px); animation-timing-function: linear; }
  42.5% { transform: translate(-1.1px, 1.1px); animation-timing-function: linear; }
  45.83% { transform: translate(-1.8px, 1.8px); animation-timing-function: linear; }
  49.17% { transform: translate(-1.5px, 1.5px); animation-timing-function: linear; }
  53.33% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: translate(-3.2px, 3.2px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(-3.2px, 3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-ticks {
  0% { opacity: 1; }
  7.5% { opacity: 0; }
  53.33%, 100% { opacity: 1; }
}
@keyframes la-link-broken-t {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: translate(0px, 3px); animation-timing-function: steps(1, end); }
  53.33% { transform: translate(0.0px, 2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { transform: translate(0px, -1px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  53.33% { transform: translate(2.6px, 0.0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { transform: translate(-1px, 0px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: translate(0px, -3px); animation-timing-function: steps(1, end); }
  53.33% { transform: translate(0.0px, -2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  53.33% { transform: translate(-2.6px, 0.0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  69.17% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-link-broken-fx-pin {
  0% { opacity: 0; }
  10% { opacity: 1; }
  53.33%, 100% { opacity: 0; }
}
@keyframes la-link-broken-fx-pin-in {
  0% { d: path("M11.2 12.8L12.8 11.2"); stroke-width: 3px; animation-timing-function: steps(1, end); }
  10% { d: path("M11.2 12.8L12.8 11.2"); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { d: path("M9 15L15 9"); stroke-width: 2.6px; animation-timing-function: steps(1, end); }
  19.17% { d: path("M9 15L15 9"); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { d: path("M8 16L16 8"); stroke-width: 2px; animation-timing-function: linear; }
  53.33%, 100% { d: path("M7 17L17 7"); stroke-width: 1px; }
}
@keyframes la-link-broken-fx-ends {
  0% { opacity: 0; }
  53.33% { opacity: 1; }
  61.25%, 100% { opacity: 0; }
}
@keyframes la-link-broken-end-u {
  0% { transform: none; animation-timing-function: steps(1, end); }
  53.33% { d: path("M12.8 11.2 17 7"); stroke-width: 1.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.25% { d: path("M16.2 7.8 17.8 6.2"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  99.92%, 100% { transform: none; }
}
@keyframes la-link-broken-end-l {
  0% { transform: none; animation-timing-function: steps(1, end); }
  53.33% { d: path("M11.2 12.8 7 17"); stroke-width: 1.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.25% { d: path("M7.8 16.2 6.2 17.8"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  99.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-link-broken .la-link-broken__up, .la-link-broken .la-link-broken__low, .la-link-broken .la-link-broken__ticks, .la-link-broken .la-link-broken__t, .la-link-broken .la-link-broken__l, .la-link-broken .la-link-broken__b, .la-link-broken .la-link-broken__r, .la-link-broken .la-link-broken__fx-pin, .la-link-broken .la-link-broken__fx-pin-in, .la-link-broken .la-link-broken__fx-ends, .la-link-broken .la-link-broken__end-u, .la-link-broken .la-link-broken__end-l { animation: none !important; } }
`

export function LinkBrokenIcon({ size = 24, animate, className, ...props }: LinkBrokenIconProps) {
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
      className={`la-link-broken${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-broken__up">
        <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      </g>
      <g className="la-link-broken__low">
        <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      </g>
      <g className="la-link-broken__ticks">
        <path className="la-link-broken__b" d="M17 20v2" />
        <path className="la-link-broken__l" d="M2 7h2" />
        <path className="la-link-broken__r" d="M20 17h2" />
        <path className="la-link-broken__t" d="M7 2v2" />
      </g>
      <g className="la-link-broken__fx-pin">
        <path className="la-link-broken__fx-pin-in" d="m9 15 6-6" />
      </g>
      <g className="la-link-broken__fx-ends">
        <path className="la-link-broken__fx-ends-art la-link-broken__end-u" d="M12.8 11.2 17 7" />
        <path className="la-link-broken__fx-ends-art la-link-broken__end-l" d="M11.2 12.8 7 17" />
      </g>
    </svg>
  )
}

export default LinkBrokenIcon
