import { type SVGProps, useId } from 'react'

export interface MicroscopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A look down the tube: the lens is racked down onto the slide and the round view opens up over everything, with one fat
// cell in it; the cell divides in two, the two into four, and the view closes back down to the slide.
const css = `
.la-microscope .la-microscope__fx-ring, .la-microscope .la-microscope__fx-cell-1, .la-microscope .la-microscope__fx-cell-2, .la-microscope .la-microscope__fx-cell-3, .la-microscope .la-microscope__fx-cell-4 { opacity: 0; }
.la-microscope .la-microscope__fx-cell-1, .la-microscope .la-microscope__fx-cell-2, .la-microscope .la-microscope__fx-cell-3, .la-microscope .la-microscope__fx-cell-4 { transform-box: view-box; transform-origin: 12px 12px; }
.la-microscope:hover .la-microscope__scope, .la-microscope.la-on .la-microscope__scope { animation: la-microscope-scope 1.2s both; }
.la-microscope:hover .la-microscope__tube, .la-microscope.la-on .la-microscope__tube { animation: la-microscope-tube 1.2s both; }
.la-microscope:hover .la-microscope__shade, .la-microscope.la-on .la-microscope__shade { animation: la-microscope-shade 1.2s both; }
.la-microscope:hover .la-microscope__fx-ring, .la-microscope.la-on .la-microscope__fx-ring { animation: la-microscope-ring 1.2s both; }
.la-microscope:hover .la-microscope__fx-cell-1, .la-microscope.la-on .la-microscope__fx-cell-1 { animation: la-microscope-cell-1 1.2s both; }
.la-microscope:hover .la-microscope__fx-cell-2, .la-microscope.la-on .la-microscope__fx-cell-2 { animation: la-microscope-cell-2 1.2s both; }
.la-microscope:hover .la-microscope__fx-cell-3, .la-microscope.la-on .la-microscope__fx-cell-3 { animation: la-microscope-cell-3 1.2s both; }
.la-microscope:hover .la-microscope__fx-cell-4, .la-microscope.la-on .la-microscope__fx-cell-4 { animation: la-microscope-cell-4 1.2s both; }
@keyframes la-microscope-scope {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  26.7% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-microscope-tube {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11.7% { transform: translateY(1.7px); animation-timing-function: steps(1, end); }
  92.5% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-microscope-shade {
  0% { r: 0px; cx: 10px; cy: 16px; animation-timing-function: steps(1, end); }
  11.7% { r: .1px; cx: 10px; cy: 16px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { r: 17px; cx: 12px; cy: 12px; animation-timing-function: steps(1, end); }
  80% { r: 17px; cx: 12px; cy: 12px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  92.5% { r: 0px; cx: 10px; cy: 16px; }
  100% { r: 0px; cx: 10px; cy: 16px; }
}
@keyframes la-microscope-ring {
  0% { opacity: 0; r: .1px; cx: 10px; cy: 16px; animation-timing-function: steps(1, end); }
  11.7% { opacity: 1; r: .1px; cx: 10px; cy: 16px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { opacity: 1; r: 10px; cx: 12px; cy: 12px; animation-timing-function: steps(1, end); }
  80% { opacity: 1; r: 10px; cx: 12px; cy: 12px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  92.5% { opacity: 1; r: .1px; cx: 10px; cy: 16px; animation-timing-function: steps(1, end); }
  92.8% { opacity: 0; r: .1px; cx: 10px; cy: 16px; }
  100% { opacity: 0; r: .1px; cx: 10px; cy: 16px; }
}
@keyframes la-microscope-cell-1 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(0.2); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(0px, 0px) scale(0.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  35.8% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.5% { opacity: 1; transform: translate(-3.5px, 1.4px) scale(0.84); animation-timing-function: steps(1, end); }
  54.2% { opacity: 1; transform: translate(-3.5px, 1.4px) scale(0.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; transform: translate(-4.65px, -1.65px) scale(0.62); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translate(-4.65px, -1.65px) scale(0.62); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  90% { opacity: 1; transform: translate(-1.5px, 3px) scale(.1); animation-timing-function: steps(1, end); }
  90.2% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-microscope-cell-2 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(0.2); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(0px, 0px) scale(0.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  35.8% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.5% { opacity: 1; transform: translate(-3.5px, 1.4px) scale(0.84); animation-timing-function: steps(1, end); }
  54.2% { opacity: 1; transform: translate(-3.5px, 1.4px) scale(0.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; transform: translate(-2.35px, 4.45px) scale(0.62); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translate(-2.35px, 4.45px) scale(0.62); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  90% { opacity: 1; transform: translate(-1.5px, 3px) scale(.1); animation-timing-function: steps(1, end); }
  90.2% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-microscope-cell-3 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(0.2); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(0px, 0px) scale(0.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  35.8% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.5% { opacity: 1; transform: translate(3.5px, -1.4px) scale(0.84); animation-timing-function: steps(1, end); }
  54.2% { opacity: 1; transform: translate(3.5px, -1.4px) scale(0.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; transform: translate(2.35px, -4.45px) scale(0.62); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translate(2.35px, -4.45px) scale(0.62); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  90% { opacity: 1; transform: translate(-1.5px, 3px) scale(.1); animation-timing-function: steps(1, end); }
  90.2% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-microscope-cell-4 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(0.2); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(0px, 0px) scale(0.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26.7% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  35.8% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.5% { opacity: 1; transform: translate(3.5px, -1.4px) scale(0.84); animation-timing-function: steps(1, end); }
  54.2% { opacity: 1; transform: translate(3.5px, -1.4px) scale(0.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.7% { opacity: 1; transform: translate(4.65px, 1.65px) scale(0.62); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translate(4.65px, 1.65px) scale(0.62); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  90% { opacity: 1; transform: translate(-1.5px, 3px) scale(.1); animation-timing-function: steps(1, end); }
  90.2% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-microscope .la-microscope__scope, .la-microscope .la-microscope__tube, .la-microscope .la-microscope__shade, .la-microscope .la-microscope__fx-ring, .la-microscope .la-microscope__fx-cell-1, .la-microscope .la-microscope__fx-cell-2, .la-microscope .la-microscope__fx-cell-3, .la-microscope .la-microscope__fx-cell-4 { animation: none !important; } }
`

export function MicroscopeIcon({ size = 24, animate, className, ...props }: MicroscopeIconProps) {
  const id = `la-microscope-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-microscope${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the view cuts the microscope away as it opens */}
        <mask id={`${id}-out`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle className="la-microscope__shade" cx="10" cy="16" r="0" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${id}-out)`}>
        <g className="la-microscope__scope">
          <path d="M6 18h8" />
          <path d="M3 22h18" />
          <path d="M14 22a7 7 0 1 0 0-14h-1" />
          <g className="la-microscope__tube">
            <path d="M9 14h2" />
            <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
            <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
          </g>
        </g>
      </g>
      <circle className="la-microscope__fx-cell-1" cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <circle className="la-microscope__fx-cell-2" cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <circle className="la-microscope__fx-cell-3" cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <circle className="la-microscope__fx-cell-4" cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <circle className="la-microscope__fx-ring" cx="10" cy="16" r=".1" />
    </svg>
  )
}

export default MicroscopeIcon
