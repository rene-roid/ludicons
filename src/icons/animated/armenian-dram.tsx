import { useId } from 'react'
import type { SVGProps } from 'react'

export interface ArmenianDramIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed by hand: the sign is wiped back to the tip of its arch, a pen comes down and writes it again in one flowing
// line, up over the top and down to the foot, then strikes the two bars across, slash, slash, and lifts away.
const css = `
.la-armenian-dram { overflow: visible; }
.la-armenian-dram .la-armenian-dram__fx-pen { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-armenian-dram:hover .la-armenian-dram__arch, .la-armenian-dram.la-on .la-armenian-dram__arch { animation: la-armenian-dram-arch 1150ms both; }
.la-armenian-dram:hover .la-armenian-dram__bar1, .la-armenian-dram.la-on .la-armenian-dram__bar1 { animation: la-armenian-dram-bar1 1150ms both; }
.la-armenian-dram:hover .la-armenian-dram__bar2, .la-armenian-dram.la-on .la-armenian-dram__bar2 { animation: la-armenian-dram-bar2 1150ms both; }
.la-armenian-dram:hover .la-armenian-dram__fx-pen, .la-armenian-dram.la-on .la-armenian-dram__fx-pen { animation: la-armenian-dram-fx-pen 1150ms both; }
@keyframes la-armenian-dram-arch {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.87; animation-timing-function: linear; }
  19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.87; animation-timing-function: linear; }
  21.19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.84; animation-timing-function: linear; }
  23.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.801; animation-timing-function: linear; }
  25.56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.752; animation-timing-function: linear; }
  27.75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.697; animation-timing-function: linear; }
  29.94% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.637; animation-timing-function: linear; }
  32.13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.572; animation-timing-function: linear; }
  34.31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.504; animation-timing-function: linear; }
  36.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.435; animation-timing-function: linear; }
  38.69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.366; animation-timing-function: linear; }
  40.88% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.298; animation-timing-function: linear; }
  43.06% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.233; animation-timing-function: linear; }
  45.25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.173; animation-timing-function: linear; }
  47.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.118; animation-timing-function: linear; }
  49.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.069; animation-timing-function: linear; }
  51.81% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.03; animation-timing-function: linear; }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-bar1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  10.4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  59.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-bar2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  10.4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-fx-pen {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.8% { opacity: 1; transform: translate(9.13px, 3.49px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.4% { opacity: 1; transform: translate(6.13px, 6.49px); animation-timing-function: linear; }
  19% { opacity: 1; transform: translate(6.13px, 6.49px); animation-timing-function: linear; }
  21.19% { opacity: 1; transform: translate(6.69px, 5.83px); animation-timing-function: linear; }
  23.38% { opacity: 1; transform: translate(7.56px, 5.09px); animation-timing-function: linear; }
  25.56% { opacity: 1; transform: translate(8.77px, 4.43px); animation-timing-function: linear; }
  27.75% { opacity: 1; transform: translate(10.31px, 4.04px); animation-timing-function: linear; }
  29.94% { opacity: 1; transform: translate(12.05px, 4.09px); animation-timing-function: linear; }
  32.13% { opacity: 1; transform: translate(13.81px, 4.7px); animation-timing-function: linear; }
  34.31% { opacity: 1; transform: translate(15.36px, 5.88px); animation-timing-function: linear; }
  36.5% { opacity: 1; transform: translate(16.47px, 7.53px); animation-timing-function: linear; }
  38.69% { opacity: 1; transform: translate(16.97px, 9.44px); animation-timing-function: linear; }
  40.88% { opacity: 1; transform: translate(17px, 11.4px); animation-timing-function: linear; }
  43.06% { opacity: 1; transform: translate(17px, 13.27px); animation-timing-function: linear; }
  45.25% { opacity: 1; transform: translate(17px, 15.02px); animation-timing-function: linear; }
  47.44% { opacity: 1; transform: translate(17px, 16.61px); animation-timing-function: linear; }
  49.63% { opacity: 1; transform: translate(17px, 18px); animation-timing-function: linear; }
  51.81% { opacity: 1; transform: translate(17px, 19.14px); animation-timing-function: linear; }
  54% { opacity: 1; transform: translate(17px, 20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.5% { opacity: 1; transform: translate(11px, 10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: translate(19px, 10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { opacity: 1; transform: translate(11px, 14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translate(19px, 14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(21.5px, 10.5px) scale(.5); animation-timing-function: steps(1, end); }
  89.1% { opacity: 0; transform: translate(21.5px, 10.5px) scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(21.5px, 10.5px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-armenian-dram .la-armenian-dram__arch, .la-armenian-dram .la-armenian-dram__bar1, .la-armenian-dram .la-armenian-dram__bar2, .la-armenian-dram .la-armenian-dram__fx-pen { animation: none !important; } }
`

export function ArmenianDramIcon({ size = 24, animate, className, ...props }: ArmenianDramIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-armenian-dram${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-armenian-dram-clear-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-armenian-dram__fx-pen" fill="#000" stroke="#000" strokeWidth={2} d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" /></mask>
      </defs>
      <g mask={`url(#la-armenian-dram-clear-${id})`}>
        <path className="la-armenian-dram__arch" pathLength={1} d="M17 20V10a6 6 0 0 0-12 0" />
        <path className="la-armenian-dram__bar1" pathLength={1} d="M11 10h8" />
        <path className="la-armenian-dram__bar2" pathLength={1} d="M11 14h8" />
      </g>
      {/* the pen; its tip sits on the end of the stroke, and the sign keeps clear of its barrel */}
      <path className="la-armenian-dram__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default ArmenianDramIcon
