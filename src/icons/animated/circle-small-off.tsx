import { useId, type SVGProps } from 'react'

export interface CircleSmallOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grounded: the slash pulls back and the little planet closes up whole (two arcs fill the cuts as the tip passes
// them); its moon comes up from behind it and swings round in front, as on circle-small, but the slash is coming
// back: the moon sees it and ducks back behind the planet the way it came, and the slash slices down across the
// empty planet, knocking it a pixel along the cut.
// The moon behind is masked by the planet's disc; the moon in front cuts a gap in the planet's outline.
const css = `
.la-circle-small-off .la-circle-small-off__fx-far, .la-circle-small-off .la-circle-small-off__fx-near, .la-circle-small-off .la-circle-small-off__fx-hole { opacity: 0; }
.la-circle-small-off .la-circle-small-off__fx-gap-tl, .la-circle-small-off .la-circle-small-off__fx-gap-br { opacity: 0; }
.la-circle-small-off:hover .la-circle-small-off__slash, .la-circle-small-off.la-on .la-circle-small-off__slash { animation: la-circle-small-off-slash 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-gap-br, .la-circle-small-off.la-on .la-circle-small-off__fx-gap-br { animation: la-circle-small-off-gap-br 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-gap-tl, .la-circle-small-off.la-on .la-circle-small-off__fx-gap-tl { animation: la-circle-small-off-gap-tl 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__moon, .la-circle-small-off.la-on .la-circle-small-off__moon { animation: la-circle-small-off-orbit 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-far, .la-circle-small-off.la-on .la-circle-small-off__fx-far { animation: la-circle-small-off-far 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-near, .la-circle-small-off.la-on .la-circle-small-off__fx-near { animation: la-circle-small-off-near 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__fx-hole, .la-circle-small-off.la-on .la-circle-small-off__fx-hole { animation: la-circle-small-off-near 1.1s both; }
.la-circle-small-off:hover .la-circle-small-off__planet, .la-circle-small-off.la-on .la-circle-small-off__planet { animation: la-circle-small-off-jolt 1.1s both; }
@keyframes la-circle-small-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  49% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-small-off-gap-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  57.79%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-gap-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.88% { opacity: 1; animation-timing-function: steps(1, end); }
  54.71%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-orbit {
  0% { transform: translate(4.36px, -4.82px); animation-timing-function: linear; }
  12% { transform: translate(4.36px, -4.82px); animation-timing-function: linear; }
  14.79% { transform: translate(5.38px, -4.88px); animation-timing-function: linear; }
  17.51% { transform: translate(6.36px, -4.84px); animation-timing-function: linear; }
  20.3% { transform: translate(7.24px, -4.68px); animation-timing-function: linear; }
  23.09% { transform: translate(7.99px, -4.40px); animation-timing-function: linear; }
  25.89% { transform: translate(8.54px, -3.99px); animation-timing-function: linear; }
  28.6% { transform: translate(8.85px, -3.44px); animation-timing-function: linear; }
  31.4% { transform: translate(8.89px, -2.76px); animation-timing-function: linear; }
  34.19% { transform: translate(8.64px, -1.98px); animation-timing-function: linear; }
  36.91% { transform: translate(8.07px, -1.10px); animation-timing-function: linear; }
  39.7% { transform: translate(7.20px, -0.18px); animation-timing-function: linear; }
  42.49% { transform: translate(6.05px, 0.77px); animation-timing-function: linear; }
  45.28% { transform: translate(4.65px, 1.70px); animation-timing-function: linear; }
  48% { transform: translate(3.06px, 2.57px); animation-timing-function: linear; }
  51% { transform: translate(3.06px, 2.57px); animation-timing-function: linear; }
  52.33% { transform: translate(3.49px, 2.33px); animation-timing-function: linear; }
  53.67% { transform: translate(4.95px, 1.50px); animation-timing-function: linear; }
  55% { transform: translate(7.18px, -0.17px); animation-timing-function: linear; }
  56.33% { transform: translate(8.79px, -2.46px); animation-timing-function: linear; }
  57.67% { transform: translate(8.24px, -4.21px); animation-timing-function: linear; }
  59% { transform: translate(6.28px, -4.84px); animation-timing-function: linear; }
  60.33% { transform: translate(4.35px, -4.81px); animation-timing-function: linear; }
  61.67% { transform: translate(4.00px, -4.52px); animation-timing-function: linear; }
  63% { transform: translate(3.76px, -4.31px); animation-timing-function: linear; }
  64.33% { transform: translate(3.61px, -4.19px); animation-timing-function: linear; }
  65.67% { transform: translate(3.52px, -4.12px); animation-timing-function: linear; }
  67% { transform: translate(3.50px, -4.10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-small-off-far {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  28.06% { opacity: 0; animation-timing-function: steps(1, end); }
  57.05% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28.06% { opacity: 1; animation-timing-function: steps(1, end); }
  57.05%, 100% { opacity: 0; }
}
@keyframes la-circle-small-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: translate(1px, 1px); animation-timing-function: linear; }
  65% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-small-off .la-circle-small-off__slash, .la-circle-small-off .la-circle-small-off__fx-gap-br, .la-circle-small-off .la-circle-small-off__fx-gap-tl, .la-circle-small-off .la-circle-small-off__moon, .la-circle-small-off .la-circle-small-off__fx-far, .la-circle-small-off .la-circle-small-off__fx-near, .la-circle-small-off .la-circle-small-off__fx-hole, .la-circle-small-off .la-circle-small-off__planet { animation: none !important; } }
`

export function CircleSmallOffIcon({ size = 24, animate, className, ...props }: CircleSmallOffIconProps) {
  const id = `la-circle-small-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-small-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="8.2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-circle-small-off__moon"><circle className="la-circle-small-off__fx-hole" cx="12" cy="12" r="3.5" fill="#000" stroke="none" /></g>
        </mask>
      </defs>
      <g className="la-circle-small-off__planet">
        <g mask={`url(#${id}-behind)`}>
          <g className="la-circle-small-off__moon"><circle className="la-circle-small-off__fx-far" cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" /></g>
        </g>
        <g mask={`url(#${id}-front)`}>
          <path d="M11.666 6.01A6 6 0 0 1 18 12" />
          <path d="M16.243 16.243a6 6 0 0 1-8.486-8.486" />
          <path className="la-circle-small-off__fx-gap-tl" d="M7.757 7.757A6 6 0 0 1 11.666 6.01" />
          <path className="la-circle-small-off__fx-gap-br" d="M18 12A6 6 0 0 1 16.243 16.243" />
        </g>
        <g className="la-circle-small-off__moon"><circle className="la-circle-small-off__fx-near" cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" /></g>
      </g>
      <path className="la-circle-small-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleSmallOffIcon
