import type { SVGProps } from 'react'

export interface RefreshCcwDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Undo: the dot swells up and bursts, and its bits fly apart in all directions; then the arrows wind back and whirl once right round backwards, and that
// drags the bits round with them, spiralling in, until they are all back together in one solid dot, with a thump.
// The arrows draw in a little while they whirl, so their heads stay clear of the frame.
const css = `
.la-refresh-ccw-dot .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot .la-refresh-ccw-dot__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw-dot .la-refresh-ccw-dot__dot { transform-box: fill-box; transform-origin: center; }
.la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-0, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-1, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-2, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-3, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-4, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-5 { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fit { animation: la-refresh-ccw-dot-fit 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__spin { animation: la-refresh-ccw-dot-spin 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__dot, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__dot { animation: la-refresh-ccw-dot-dot 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-0, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-0 { animation: la-refresh-ccw-dot-bit-0 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-1, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-1 { animation: la-refresh-ccw-dot-bit-1 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-2, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-2 { animation: la-refresh-ccw-dot-bit-2 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-3, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-3 { animation: la-refresh-ccw-dot-bit-3 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-4, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-4 { animation: la-refresh-ccw-dot-bit-4 1.35s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fx-bit-5, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fx-bit-5 { animation: la-refresh-ccw-dot-bit-5 1.35s both; }
@keyframes la-refresh-ccw-dot-fit {
  0%, 24.44% { transform: none; animation-timing-function: ease-in-out; }
  38.52%, 64.44% { transform: scale(.86); animation-timing-function: ease-in-out; }
  78.52%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-spin {
  0%, 24.44% { transform: none; animation-timing-function: ease-in-out; }
  38.52% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  81.48% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  81.56%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-dot {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.37% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.48% { opacity: 1; transform: scale(1.9); animation-timing-function: steps(1, end); }
  15.56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67.33% { opacity: 0; transform: scale(1.2); animation-timing-function: steps(1, end); }
  67.41% { opacity: 1; transform: scale(1.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-refresh-ccw-dot-bit-0 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(15.2px, 13.2px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(15.3px, 12.7px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(15px, 11.2px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(13.4px, 9.6px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(11.1px, 10.2px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(10.9px, 11.9px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@keyframes la-refresh-ccw-dot-bit-1 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(12.8px, 16.5px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(13.4px, 16.4px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(15px, 15px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(15.7px, 12px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(13.6px, 9.7px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(11.4px, 10.7px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@keyframes la-refresh-ccw-dot-bit-2 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(9.4px, 14.2px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(9.7px, 14.5px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(11.2px, 15px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(13.4px, 14.4px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(14px, 12.2px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(12.6px, 11.1px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@keyframes la-refresh-ccw-dot-bit-3 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(7.7px, 10.4px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(7.5px, 11px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(7.9px, 13.1px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(10.2px, 15.2px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(13.2px, 14.5px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(13.5px, 12.1px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@keyframes la-refresh-ccw-dot-bit-4 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(11.4px, 8.7px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(10.9px, 8.8px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(9.8px, 9.8px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(9.3px, 12px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(10.8px, 13.7px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(12.5px, 13px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@keyframes la-refresh-ccw-dot-bit-5 {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 41.48% { opacity: 1; transform: translate(15.5px, 9px); animation-timing-function: linear; }
  45.93% { opacity: 1; transform: translate(15.1px, 8.6px); animation-timing-function: linear; }
  50.37% { opacity: 1; transform: translate(13.1px, 7.9px); animation-timing-function: linear; }
  54.81% { opacity: 1; transform: translate(10.2px, 8.8px); animation-timing-function: linear; }
  59.26% { opacity: 1; transform: translate(9.3px, 11.8px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translate(11.2px, 13.2px); animation-timing-function: linear; }
  67.41% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  67.48%, 100% { opacity: 0; transform: translate(12px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw-dot .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot .la-refresh-ccw-dot__dot, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-0, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-1, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-2, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-3, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-4, .la-refresh-ccw-dot .la-refresh-ccw-dot__fx-bit-5 { animation: none !important; } }
`

export function RefreshCcwDotIcon({ size = 24, animate, className, ...props }: RefreshCcwDotIconProps) {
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
      className={`la-refresh-ccw-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-refresh-ccw-dot__fit">
        <g className="la-refresh-ccw-dot__spin">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </g>
      </g>
      <circle className="la-refresh-ccw-dot__dot" cx="12" cy="12" r="1" />
      <g fill="currentColor" stroke="none">
        <circle className="la-refresh-ccw-dot__fx-bit-0" r="1.15" />
        <circle className="la-refresh-ccw-dot__fx-bit-1" r="1.15" />
        <circle className="la-refresh-ccw-dot__fx-bit-2" r="1.15" />
        <circle className="la-refresh-ccw-dot__fx-bit-3" r="1.15" />
        <circle className="la-refresh-ccw-dot__fx-bit-4" r="1.15" />
        <circle className="la-refresh-ccw-dot__fx-bit-5" r="1.15" />
      </g>
    </svg>
  )
}

export default RefreshCcwDotIcon
