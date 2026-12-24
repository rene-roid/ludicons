import type { SVGProps } from 'react'

export interface VirusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It multiplies: the three spots inside swell and split, five, then seven, as the crown of spikes winds round, until
// the virus is packed full; then it bursts and four baby viruses shoot out to the corners.
const css = `
.la-virus { overflow: visible; }
.la-virus__fx-baby-a, .la-virus__fx-baby-b, .la-virus__fx-baby-c, .la-virus__fx-baby-d { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-virus__fx-cell-1, .la-virus__fx-cell-2, .la-virus__fx-cell-3, .la-virus__fx-cell-4, .la-virus__fx-cell-5, .la-virus__fx-cell-6, .la-virus__fx-cell-7 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-virus__crown { transform-box: view-box; transform-origin: 12px 12px; }
.la-virus:hover .la-virus__spots, .la-virus.la-on .la-virus__spots { animation: la-virus-spots 1.2s both; }
.la-virus:hover .la-virus__crown, .la-virus.la-on .la-virus__crown { animation: la-virus-crown 1.2s both; }
.la-virus:hover .la-virus__fx-cell-1, .la-virus.la-on .la-virus__fx-cell-1 { animation: la-virus-cell-1 1.2s both; }
.la-virus:hover .la-virus__fx-cell-2, .la-virus.la-on .la-virus__fx-cell-2 { animation: la-virus-cell-2 1.2s both; }
.la-virus:hover .la-virus__fx-cell-3, .la-virus.la-on .la-virus__fx-cell-3 { animation: la-virus-cell-3 1.2s both; }
.la-virus:hover .la-virus__fx-cell-4, .la-virus.la-on .la-virus__fx-cell-4 { animation: la-virus-cell-4 1.2s both; }
.la-virus:hover .la-virus__fx-cell-5, .la-virus.la-on .la-virus__fx-cell-5 { animation: la-virus-cell-5 1.2s both; }
.la-virus:hover .la-virus__fx-cell-6, .la-virus.la-on .la-virus__fx-cell-6 { animation: la-virus-cell-6 1.2s both; }
.la-virus:hover .la-virus__fx-cell-7, .la-virus.la-on .la-virus__fx-cell-7 { animation: la-virus-cell-7 1.2s both; }
.la-virus:hover .la-virus__fx-baby-a, .la-virus.la-on .la-virus__fx-baby-a { animation: la-virus-baby-a 1.2s both; }
.la-virus:hover .la-virus__fx-baby-b, .la-virus.la-on .la-virus__fx-baby-b { animation: la-virus-baby-b 1.2s both; }
.la-virus:hover .la-virus__fx-baby-c, .la-virus.la-on .la-virus__fx-baby-c { animation: la-virus-baby-c 1.2s both; }
.la-virus:hover .la-virus__fx-baby-d, .la-virus.la-on .la-virus__fx-baby-d { animation: la-virus-baby-d 1.2s both; }
@keyframes la-virus-spots {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 1; }
}
@keyframes la-virus-crown {
  0%, 2.5% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: rotate(90deg); }
  99.17% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-virus-cell-1 {
  0% { opacity: 0; transform: translate(0px, -0.95px) scale(.6); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: translate(0px, -0.95px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-2 {
  0% { opacity: 0; transform: translate(-1.42px, -0.03px) scale(.6); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: translate(-1.42px, -0.03px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-3 {
  0% { opacity: 0; transform: translate(0.42px, 1.98px) scale(.6); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: translate(0.42px, 1.98px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-4 {
  0% { opacity: 0; transform: translate(-3.42px, 1.98px) scale(.9); animation-timing-function: steps(1, end); }
  15.83% { opacity: 1; transform: translate(-3.42px, 1.98px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-5 {
  0% { opacity: 0; transform: translate(6.84px, -3.94px) scale(.9); animation-timing-function: steps(1, end); }
  15.83% { opacity: 1; transform: translate(6.84px, -3.94px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-6 {
  0% { opacity: 0; transform: translate(-3.42px, 1.97px) scale(.9); animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; transform: translate(-3.42px, 1.97px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-cell-7 {
  0% { opacity: 0; transform: translate(0px, 3.95px) scale(.9); animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; transform: translate(0px, 3.95px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-baby-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translate(7.5px, 7.5px) rotate(0deg) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { opacity: 1; transform: translate(1.4px, 1.4px) rotate(60deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { opacity: 1; transform: translate(0.8px, 0.8px) rotate(80deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translate(-1px, -1px) rotate(120deg) scale(0.2); animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-baby-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translate(16.5px, 7.5px) rotate(0deg) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { opacity: 1; transform: translate(22.6px, 1.4px) rotate(60deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { opacity: 1; transform: translate(23.2px, 0.8px) rotate(80deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translate(25px, -1px) rotate(120deg) scale(0.2); animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-baby-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translate(16.5px, 16.5px) rotate(0deg) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { opacity: 1; transform: translate(22.6px, 22.6px) rotate(60deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { opacity: 1; transform: translate(23.2px, 23.2px) rotate(80deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translate(25px, 25px) rotate(120deg) scale(0.2); animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-baby-d {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translate(7.5px, 16.5px) rotate(0deg) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { opacity: 1; transform: translate(1.4px, 22.6px) rotate(60deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { opacity: 1; transform: translate(0.8px, 23.2px) rotate(80deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translate(-1px, 25px) rotate(120deg) scale(0.2); animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-virus .la-virus__spots, .la-virus .la-virus__crown, .la-virus .la-virus__fx-cell-1, .la-virus .la-virus__fx-cell-2, .la-virus .la-virus__fx-cell-3, .la-virus .la-virus__fx-cell-4, .la-virus .la-virus__fx-cell-5, .la-virus .la-virus__fx-cell-6, .la-virus .la-virus__fx-cell-7, .la-virus .la-virus__fx-baby-a, .la-virus .la-virus__fx-baby-b, .la-virus .la-virus__fx-baby-c, .la-virus .la-virus__fx-baby-d { animation: none !important; } }
`

export function VirusIcon({ size = 24, animate, className, ...props }: VirusIconProps) {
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
      className={`la-virus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-virus__fx-baby-a">
        <circle className="la-virus__fx-baby-a-body" r="2.1" fill="currentColor" stroke="none" />
        <path className="la-virus__fx-baby-a-spikes" strokeWidth={1.3} d="M1.6 0L3.2 0M0.8 1.4L1.6 2.8M-0.8 1.4L-1.6 2.8M-1.6 0L-3.2 0M-0.8 -1.4L-1.6 -2.8M0.8 -1.4L1.6 -2.8" />
      </g>
      <g className="la-virus__fx-baby-b">
        <circle className="la-virus__fx-baby-b-body" r="2.1" fill="currentColor" stroke="none" />
        <path className="la-virus__fx-baby-b-spikes" strokeWidth={1.3} d="M1.6 0L3.2 0M0.8 1.4L1.6 2.8M-0.8 1.4L-1.6 2.8M-1.6 0L-3.2 0M-0.8 -1.4L-1.6 -2.8M0.8 -1.4L1.6 -2.8" />
      </g>
      <g className="la-virus__fx-baby-c">
        <circle className="la-virus__fx-baby-c-body" r="2.1" fill="currentColor" stroke="none" />
        <path className="la-virus__fx-baby-c-spikes" strokeWidth={1.3} d="M1.6 0L3.2 0M0.8 1.4L1.6 2.8M-0.8 1.4L-1.6 2.8M-1.6 0L-3.2 0M-0.8 -1.4L-1.6 -2.8M0.8 -1.4L1.6 -2.8" />
      </g>
      <g className="la-virus__fx-baby-d">
        <circle className="la-virus__fx-baby-d-body" r="2.1" fill="currentColor" stroke="none" />
        <path className="la-virus__fx-baby-d-spikes" strokeWidth={1.3} d="M1.6 0L3.2 0M0.8 1.4L1.6 2.8M-0.8 1.4L-1.6 2.8M-1.6 0L-3.2 0M-0.8 -1.4L-1.6 -2.8M0.8 -1.4L1.6 -2.8" />
      </g>
      <g className="la-virus__crown">
        <path d="M12 22v-3" />
        <path d="M12 2v3" />
        <path d="M13 22h-2" />
        <path d="M13 2h-2" />
        <path d="m16.5 19.794-1-1.733" />
        <path d="m16.5 4.205-1 1.732" />
        <path d="m19.794 16.5-1.732-1" />
        <path d="m19.794 7.5-1.732 1" />
        <path d="M2 12h3" />
        <path d="M2 13v-2" />
        <path d="M22 12h-3" />
        <path d="M22 13v-2" />
        <path d="m4.206 16.5 1.732-1" />
        <path d="m4.206 7.5 1.732 1" />
        <path d="m7.5 19.794 1-1.733" />
        <path d="m7.5 4.205 1 1.732" />
      </g>
      <circle cx="12" cy="12" r="7" />
      <g className="la-virus__spots">
        <path d="M12 14.991h.01" />
        <path d="M13.99 10H14" />
        <path d="M9 12h.01" />
      </g>
      <circle className="la-virus__fx-cell-1" cx="12" cy="15.95" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-2" cx="15.42" cy="10.03" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-3" cx="8.58" cy="10.02" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-4" cx="15.42" cy="13.97" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-5" cx="8.58" cy="13.97" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-6" cx="12" cy="8.05" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-virus__fx-cell-7" cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default VirusIcon
