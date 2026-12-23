import type { SVGProps } from 'react'

export interface GrapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ripening on the vine: starting at the stem the grapes turn dark and plump one after another down to the tip, then they are
// plucked off from the tip back up, and a fresh one is left in each place.
const css = `
.la-grape .la-grape__fx-ripe-1 { opacity: 0; transform-box: view-box; transform-origin: 18.15px 10.09px; }
.la-grape .la-grape__fx-ripe-2 { opacity: 0; transform-box: view-box; transform-origin: 13.91px 5.85px; }
.la-grape .la-grape__fx-ripe-3 { opacity: 0; transform-box: view-box; transform-origin: 16.6px 15.89px; }
.la-grape .la-grape__fx-ripe-4 { opacity: 0; transform-box: view-box; transform-origin: 12.35px 11.65px; }
.la-grape .la-grape__fx-ripe-5 { opacity: 0; transform-box: view-box; transform-origin: 8.11px 7.4px; }
.la-grape .la-grape__fx-ripe-6 { opacity: 0; transform-box: view-box; transform-origin: 10.8px 17.44px; }
.la-grape .la-grape__fx-ripe-7 { opacity: 0; transform-box: view-box; transform-origin: 6.56px 13.2px; }
.la-grape .la-grape__fx-ripe-8 { opacity: 0; transform-box: view-box; transform-origin: 5px 19px; }
.la-grape:hover .la-grape__grape-1, .la-grape.la-on .la-grape__grape-1 { animation: la-grape-grape-1 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-1, .la-grape.la-on .la-grape__fx-ripe-1 { animation: la-grape-fx-ripe-1 1.15s both; }
.la-grape:hover .la-grape__grape-2, .la-grape.la-on .la-grape__grape-2 { animation: la-grape-grape-2 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-2, .la-grape.la-on .la-grape__fx-ripe-2 { animation: la-grape-fx-ripe-2 1.15s both; }
.la-grape:hover .la-grape__grape-3, .la-grape.la-on .la-grape__grape-3 { animation: la-grape-grape-3 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-3, .la-grape.la-on .la-grape__fx-ripe-3 { animation: la-grape-fx-ripe-3 1.15s both; }
.la-grape:hover .la-grape__grape-4, .la-grape.la-on .la-grape__grape-4 { animation: la-grape-grape-4 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-4, .la-grape.la-on .la-grape__fx-ripe-4 { animation: la-grape-fx-ripe-4 1.15s both; }
.la-grape:hover .la-grape__grape-5, .la-grape.la-on .la-grape__grape-5 { animation: la-grape-grape-5 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-5, .la-grape.la-on .la-grape__fx-ripe-5 { animation: la-grape-fx-ripe-5 1.15s both; }
.la-grape:hover .la-grape__grape-6, .la-grape.la-on .la-grape__grape-6 { animation: la-grape-grape-6 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-6, .la-grape.la-on .la-grape__fx-ripe-6 { animation: la-grape-fx-ripe-6 1.15s both; }
.la-grape:hover .la-grape__grape-7, .la-grape.la-on .la-grape__grape-7 { animation: la-grape-grape-7 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-7, .la-grape.la-on .la-grape__fx-ripe-7 { animation: la-grape-fx-ripe-7 1.15s both; }
.la-grape:hover .la-grape__grape-8, .la-grape.la-on .la-grape__grape-8 { animation: la-grape-grape-8 1.15s both; }
.la-grape:hover .la-grape__fx-ripe-8, .la-grape.la-on .la-grape__fx-ripe-8 { animation: la-grape-fx-ripe-8 1.15s both; }
@keyframes la-grape-grape-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { opacity: 0; animation-timing-function: steps(1, end); }
  86.52% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-1 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.3% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86.61% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.35% { opacity: 0; animation-timing-function: steps(1, end); }
  83.3% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-2 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  6.35% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.91% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.39% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.7% { opacity: 0; animation-timing-function: steps(1, end); }
  78.7% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-3 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  12.7% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.26% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  78.78% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16.35% { opacity: 0; animation-timing-function: steps(1, end); }
  76.09% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-4 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  16.35% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.91% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.09% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-5 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  73.48% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-5 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.57% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.57% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-6 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.3% { opacity: 0; animation-timing-function: steps(1, end); }
  68.26% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-6 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  27.3% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.87% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.26% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.35% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-7 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  30.96% { opacity: 0; animation-timing-function: steps(1, end); }
  65.65% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-7 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  30.96% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.52% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.65% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  65.74% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-grape-grape-8 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40.09% { opacity: 0; animation-timing-function: steps(1, end); }
  59.13% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-grape-fx-ripe-8 {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  40.09% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.65% { opacity: 1; transform: none; animation-timing-function: linear; }
  59.13% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  59.22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grape .la-grape__grape-1, .la-grape .la-grape__fx-ripe-1, .la-grape .la-grape__grape-2, .la-grape .la-grape__fx-ripe-2, .la-grape .la-grape__grape-3, .la-grape .la-grape__fx-ripe-3, .la-grape .la-grape__grape-4, .la-grape .la-grape__fx-ripe-4, .la-grape .la-grape__grape-5, .la-grape .la-grape__fx-ripe-5, .la-grape .la-grape__grape-6, .la-grape .la-grape__fx-ripe-6, .la-grape .la-grape__grape-7, .la-grape .la-grape__fx-ripe-7, .la-grape .la-grape__grape-8, .la-grape .la-grape__fx-ripe-8 { animation: none !important; } }
`

export function GrapeIcon({ size = 24, animate, className, ...props }: GrapeIconProps) {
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
      className={`la-grape${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 5V2l-5.89 5.89" />
      <circle className="la-grape__grape-1" cx="18.15" cy="10.09" r="3" />
      <circle className="la-grape__grape-2" cx="13.91" cy="5.85" r="3" />
      <circle className="la-grape__grape-3" cx="16.6" cy="15.89" r="3" />
      <circle className="la-grape__grape-4" cx="12.35" cy="11.65" r="3" />
      <circle className="la-grape__grape-5" cx="8.11" cy="7.4" r="3" />
      <circle className="la-grape__grape-6" cx="10.8" cy="17.44" r="3" />
      <circle className="la-grape__grape-7" cx="6.56" cy="13.2" r="3" />
      <circle className="la-grape__grape-8" cx="5" cy="19" r="3" />
      <circle className="la-grape__fx-ripe-1" cx="18.15" cy="10.09" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-2" cx="13.91" cy="5.85" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-3" cx="16.6" cy="15.89" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-4" cx="12.35" cy="11.65" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-5" cx="8.11" cy="7.4" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-6" cx="10.8" cy="17.44" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-7" cx="6.56" cy="13.2" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-ripe-8" cx="5" cy="19" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GrapeIcon
