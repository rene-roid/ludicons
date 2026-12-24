import { type SVGProps, useId } from 'react'

export interface Package2PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is a present: the box is wrapped in black from the bottom up, a white ribbon is run down the middle and round it, and a big white bow is
// tied where they cross, first one loop, then the other; it is pulled tight. Then the bow comes undone and the paper slides off again.
// Ribbon and bow are cut out of the solid box with a mask.
const css = `
.la-package-2-playful .la-package-2-playful__fx-paper, .la-package-2-playful .la-package-2-playful__fx-ribbon { opacity: 0; }
.la-package-2-playful .la-package-2-playful__fx-band, .la-package-2-playful .la-package-2-playful__fx-loop-l, .la-package-2-playful .la-package-2-playful__fx-loop-r { opacity: 0; transform-box: view-box; transform-origin: 12px 13.5px; }
.la-package-2-playful:hover .la-package-2-playful__knock, .la-package-2-playful.la-on .la-package-2-playful__knock { animation: la-package-2-playful-knock 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__fx-paper, .la-package-2-playful.la-on .la-package-2-playful__fx-paper { animation: la-package-2-playful-paper 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__lines, .la-package-2-playful.la-on .la-package-2-playful__lines { animation: la-package-2-playful-lines 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__fx-ribbon, .la-package-2-playful.la-on .la-package-2-playful__fx-ribbon { animation: la-package-2-playful-ribbon 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__fx-band, .la-package-2-playful.la-on .la-package-2-playful__fx-band { animation: la-package-2-playful-band 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__fx-loop-l, .la-package-2-playful.la-on .la-package-2-playful__fx-loop-l { animation: la-package-2-playful-loop-l 1.4s both; }
.la-package-2-playful:hover .la-package-2-playful__fx-loop-r, .la-package-2-playful.la-on .la-package-2-playful__fx-loop-r { animation: la-package-2-playful-loop-r 1.4s both; }
@keyframes la-package-2-playful-knock {
  0%, 45.64% { transform: none; animation-timing-function: steps(1, end); }
  45.71% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.43%, 100% { transform: none; }
}
@keyframes la-package-2-playful-paper {
  0% { opacity: 0; transform: translateY(19px); animation-timing-function: steps(1, end); }
  1.43% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.43%, 77.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.57% { opacity: 1; transform: translateY(19px); animation-timing-function: steps(1, end); }
  93.64%, 100% { opacity: 0; transform: none; }
}
@keyframes la-package-2-playful-lines {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16.43% { opacity: 0; animation-timing-function: steps(1, end); }
  77.86%, 100% { opacity: 1; }
}
@keyframes la-package-2-playful-ribbon {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.14%, 72.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.86%, 93.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.65; animation-timing-function: steps(1, end); }
  93.64%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.65; }
}
@keyframes la-package-2-playful-band {
  0% { opacity: 0; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  16.43% { opacity: 1; transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57%, 77.86% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.93%, 100% { opacity: 0; transform: none; }
}
@keyframes la-package-2-playful-loop-l {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(.1) rotate(-40deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.71%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.71% { opacity: 1; transform: scale(.1) rotate(-40deg); animation-timing-function: steps(1, end); }
  75.79%, 100% { opacity: 0; transform: none; }
}
@keyframes la-package-2-playful-loop-r {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  35.71% { opacity: 1; transform: scale(.1) rotate(40deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.86% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.71%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.71% { opacity: 1; transform: scale(.1) rotate(40deg); animation-timing-function: steps(1, end); }
  75.79%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-2-playful .la-package-2-playful__knock, .la-package-2-playful .la-package-2-playful__fx-paper, .la-package-2-playful .la-package-2-playful__lines, .la-package-2-playful .la-package-2-playful__fx-ribbon, .la-package-2-playful .la-package-2-playful__fx-band, .la-package-2-playful .la-package-2-playful__fx-loop-l, .la-package-2-playful .la-package-2-playful__fx-loop-r { animation: none !important; } }
`

export function Package2PlayfulIcon({ size = 24, animate, className, ...props }: Package2PlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boxId = `la-package-2-playful-box-${uid}`
  const ribbonId = `la-package-2-playful-ribbon-${uid}`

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
      className={`la-package-2-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={boxId}>
          <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
        </clipPath>
        <mask id={ribbonId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-package-2-playful__fx-ribbon" pathLength={1} d="M12 3v18" />
            <path className="la-package-2-playful__fx-band" d="M4 13.5h16" />
            <g fill="white" strokeWidth={1.7}>
              <path className="la-package-2-playful__fx-loop-l" d="M12 13.5C11.4 9.6 7.8 6.4 6 8 4.2 9.9 8 13.2 12 13.5z" />
              <path className="la-package-2-playful__fx-loop-r" d="M12 13.5C12.6 9.6 16.2 6.4 18 8 19.8 9.9 16 13.2 12 13.5z" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-package-2-playful__knock">
        <g className="la-package-2-playful__lines">
          <path d="M12 3v6" />
          <path d="M3.054 9.013h17.893" />
        </g>
        <g clipPath={`url(#${boxId})`}>
          <g mask={`url(#${ribbonId})`}>
            <rect className="la-package-2-playful__fx-paper" x="2" y="2" width="20" height="20" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
      </g>
    </svg>
  )
}

export default Package2PlayfulIcon
