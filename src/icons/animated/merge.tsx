import type { SVGProps } from 'react'

export interface MergeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two become one: the arrow unzips into two smaller arrows, each on its own lane; they swing together, fuse into one
// thick arrow, and it shoots up with the strength of both.
const css = `
.la-merge .la-merge__fx-lanes { opacity: 0; }
.la-merge:hover .la-merge__fx-lanes-left, .la-merge.la-on .la-merge__fx-lanes-left { animation: la-merge-left 1.15s both; }
.la-merge:hover .la-merge__fx-lanes-head-l, .la-merge.la-on .la-merge__fx-lanes-head-l { animation: la-merge-head-l 1.15s both; }
.la-merge:hover .la-merge__fx-lanes-head-r, .la-merge.la-on .la-merge__fx-lanes-head-r { animation: la-merge-head-r 1.15s both; }
.la-merge:hover .la-merge__fx-lanes-right, .la-merge.la-on .la-merge__fx-lanes-right { animation: la-merge-right 1.15s both; }
.la-merge:hover .la-merge__fx-lanes, .la-merge.la-on .la-merge__fx-lanes { animation: la-merge-lanes-show 1.15s both; }
.la-merge:hover .la-merge__whole, .la-merge.la-on .la-merge__whole { animation: la-merge-whole-hide 1.15s both; }
@keyframes la-merge-left {
  0% { d: path("M12 2L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { d: path("M6 7L6 13C6 15 5.5 17 5 18.6L4 22"); stroke-width: 2px; animation-timing-function: linear; }
  31.3% { d: path("M6 7L6 13C6 15 5.5 17 5 18.6L4 22"); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  43.48% { d: path("M12 6L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22"); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { d: path("M12 2.4L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22"); stroke-width: 3px; animation-timing-function: linear; }
  67.83% { d: path("M12 2.4L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22"); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { d: path("M12 2L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22"); stroke-width: 2px; }
}
@keyframes la-merge-head-l {
  0% { d: path("M8 6L12 2L16 6"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { d: path("M3 10L6 7L9 10"); stroke-width: 2px; animation-timing-function: linear; }
  31.3% { d: path("M3 10L6 7L9 10"); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  43.48% { d: path("M8.4 9.6L12 6L15.6 9.6"); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { d: path("M7.4 7L12 2.4L16.6 7"); stroke-width: 3px; animation-timing-function: linear; }
  67.83% { d: path("M7.4 7L12 2.4L16.6 7"); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { d: path("M8 6L12 2L16 6"); stroke-width: 2px; }
}
@keyframes la-merge-head-r {
  0% { d: path("M8 6L12 2L16 6"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { d: path("M15 10L18 7L21 10"); stroke-width: 2px; animation-timing-function: linear; }
  31.3% { d: path("M15 10L18 7L21 10"); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  43.48% { d: path("M8.4 9.6L12 6L15.6 9.6"); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { d: path("M7.4 7L12 2.4L16.6 7"); stroke-width: 3px; animation-timing-function: linear; }
  67.83% { d: path("M7.4 7L12 2.4L16.6 7"); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { d: path("M8 6L12 2L16 6"); stroke-width: 2px; }
}
@keyframes la-merge-right {
  0% { d: path("M12 2L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { d: path("M18 7L18 13C18 15 18.5 17 19 18.6L20 22"); stroke-width: 2px; animation-timing-function: linear; }
  31.3% { d: path("M18 7L18 13C18 15 18.5 17 19 18.6L20 22"); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  43.48% { d: path("M12 6L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22"); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { d: path("M12 2.4L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22"); stroke-width: 3px; animation-timing-function: linear; }
  67.83% { d: path("M12 2.4L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22"); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { d: path("M12 2L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22"); stroke-width: 2px; }
}
@keyframes la-merge-lanes-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; animation-timing-function: steps(1, end); }
  87.39%, 100% { opacity: 0; }
}
@keyframes la-merge-whole-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.87% { opacity: 0; animation-timing-function: steps(1, end); }
  87.39%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-merge .la-merge__fx-lanes-left, .la-merge .la-merge__fx-lanes-head-l, .la-merge .la-merge__fx-lanes-head-r, .la-merge .la-merge__fx-lanes-right, .la-merge .la-merge__fx-lanes, .la-merge .la-merge__whole { animation: none !important; } }
`

export function MergeIcon({ size = 24, animate, className, ...props }: MergeIconProps) {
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
      className={`la-merge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-merge__whole">
        <path d="m8 6 4-4 4 4" />
        <path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22" />
        <path d="m20 22-5-5" />
      </g>
      <g className="la-merge__fx-lanes">
        <path className="la-merge__fx-lanes-left" d="M12 2L12 12.3C12.01 13.38 11.59 14.41 10.83 15.17L4 22" />
        <path className="la-merge__fx-lanes-right" d="M12 2L12 12C12 13.5 12.8 14.8 13.6 15.6L20 22" />
        <path className="la-merge__fx-lanes-head-l" d="M8 6L12 2L16 6" />
        <path className="la-merge__fx-lanes-head-r" d="M8 6L12 2L16 6" />
      </g>
    </svg>
  )
}

export default MergeIcon
