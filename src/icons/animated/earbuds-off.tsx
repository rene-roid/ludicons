import { type SVGProps, useId } from 'react'

export interface EarbudsOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The music is cut: the slash pulls back and the pair heals, sound fills both buds from the stems up and leaves their
// tips in waves, then the slash strikes through and it drains away in silence.
const css = `
.la-earbuds-off { overflow: visible; }
.la-earbuds-off .la-earbuds-off__fx-lost, .la-earbuds-off .la-earbuds-off__fx-halo, .la-earbuds-off .la-earbuds-off__fx-bud, .la-earbuds-off .la-earbuds-off__fx-ink, .la-earbuds-off .la-earbuds-off__fx-near-l, .la-earbuds-off .la-earbuds-off__fx-far-l, .la-earbuds-off .la-earbuds-off__fx-near-r, .la-earbuds-off .la-earbuds-off__fx-far-r { opacity: 0; }
.la-earbuds-off:hover .la-earbuds-off__slash, .la-earbuds-off.la-on .la-earbuds-off__slash { animation: la-earbuds-off-slash 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-halo, .la-earbuds-off.la-on .la-earbuds-off__fx-halo { animation: la-earbuds-off-slash 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-lost, .la-earbuds-off.la-on .la-earbuds-off__fx-lost { animation: la-earbuds-off-fx-lost 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-bud, .la-earbuds-off.la-on .la-earbuds-off__fx-bud { animation: la-earbuds-off-fx-bud 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-ink, .la-earbuds-off.la-on .la-earbuds-off__fx-ink { animation: la-earbuds-off-fx-ink 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-near-l, .la-earbuds-off.la-on .la-earbuds-off__fx-near-l { animation: la-earbuds-off-fx-near-l 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-far-l, .la-earbuds-off.la-on .la-earbuds-off__fx-far-l { animation: la-earbuds-off-fx-far-l 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-near-r, .la-earbuds-off.la-on .la-earbuds-off__fx-near-r { animation: la-earbuds-off-fx-near-r 1.08s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-far-r, .la-earbuds-off.la-on .la-earbuds-off__fx-far-r { animation: la-earbuds-off-fx-far-r 1.08s both; }
@keyframes la-earbuds-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13.98% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  54.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  65.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-earbuds-off-fx-lost {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.3%, 61.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  83.43%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-earbuds-off-fx-bud {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; animation-timing-function: steps(1, end); }
  83.43%, 100% { opacity: 0; }
}
@keyframes la-earbuds-off-fx-ink {
  0% { opacity: 0; transform: translateY(21px); animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.48%, 57.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33% { opacity: 1; transform: translateY(21px); animation-timing-function: steps(1, end); }
  83.43%, 100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-earbuds-off-fx-near-l {
  0%, 26.85% { opacity: 0; transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  36.11%, 55.56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.89%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-off-fx-far-l {
  0%, 35.19% { opacity: 0; transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  44.44%, 55.56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.89%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-off-fx-near-r {
  0%, 26.85% { opacity: 0; transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  36.11%, 55.56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.89%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-off-fx-far-r {
  0%, 35.19% { opacity: 0; transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  44.44%, 55.56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.89%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds-off .la-earbuds-off__slash, .la-earbuds-off .la-earbuds-off__fx-halo, .la-earbuds-off .la-earbuds-off__fx-lost, .la-earbuds-off .la-earbuds-off__fx-bud, .la-earbuds-off .la-earbuds-off__fx-ink, .la-earbuds-off .la-earbuds-off__fx-near-l, .la-earbuds-off .la-earbuds-off__fx-far-l, .la-earbuds-off .la-earbuds-off__fx-near-r, .la-earbuds-off .la-earbuds-off__fx-far-r { animation: none !important; } }
`

export function EarbudsOffIcon({ size = 24, animate, className, ...props }: EarbudsOffIconProps) {
  const id = `la-earbuds-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-earbuds-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}><path className="la-earbuds-off__fx-ink" d="M0 0h24v23H0z" /></clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-earbuds-off__fx-halo" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={5.6} strokeLinecap="butt" />
        </mask>
      </defs>
      <path d="M10 10v9a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661 5 5 0 0 1 1.359-1.084" />
      <path d="M14 14v5a2 2 90 0 0 4 0v-1" />
      <path d="M18 12.343V11a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3a4 4 90 0 0-4 4v1.343" />
      <path className="la-earbuds-off__fx-lost" pathLength={1} d="M3.609 3.609A5 5 0 0 1 6 3a4 4 0 0 1 4 4v3" />
      <path className="la-earbuds-off__fx-lost" pathLength={1} d="M14 8.343V14" />
      <path className="la-earbuds-off__fx-lost" pathLength={1} d="M18 12.343V18" />
      <g mask={`url(#${id}-gap)`}>
        <g clipPath={`url(#${id}-level)`}><path className="la-earbuds-off__fx-bud" fill="currentColor" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" /></g>
      </g>
      <path className="la-earbuds-off__fx-near-l" d="M-.9 4.2a5 5 0 0 0 0 5.6" />
      <path className="la-earbuds-off__fx-far-l" d="M-3.9 2.6a8 8 0 0 0 0 8.8" />
      <path className="la-earbuds-off__fx-near-r" d="M24.9 4.2a5 5 0 0 1 0 5.6" />
      <path className="la-earbuds-off__fx-far-r" d="M27.9 2.6a8 8 0 0 1 0 8.8" />
      <path className="la-earbuds-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default EarbudsOffIcon
