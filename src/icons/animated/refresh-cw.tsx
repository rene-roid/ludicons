import { type SVGProps, useId } from 'react'

export interface RefreshCwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good as new: there is a flower in the middle, and it wilts, its head hanging down; the arrows wind back, whirl once right round, and up comes the stem
// and the flower is in full bloom again, fresh as the morning. Then it is gone.
// The arrows draw in a little while they whirl, so their heads stay inside the frame and clear of the flower.
const css = `
.la-refresh-cw .la-refresh-cw__fit, .la-refresh-cw .la-refresh-cw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw .la-refresh-cw__fx-stem { opacity: 0; }
.la-refresh-cw .la-refresh-cw__fx-bloom { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-refresh-cw .la-refresh-cw__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 15.4px; }
.la-refresh-cw:hover .la-refresh-cw__fit, .la-refresh-cw.la-on .la-refresh-cw__fit { animation: la-refresh-cw-fit 1.5s both; }
.la-refresh-cw:hover .la-refresh-cw__spin, .la-refresh-cw.la-on .la-refresh-cw__spin { animation: la-refresh-cw-spin 1.5s both; }
.la-refresh-cw:hover .la-refresh-cw__fx-stem, .la-refresh-cw.la-on .la-refresh-cw__fx-stem { animation: la-refresh-cw-stem 1.5s both; }
.la-refresh-cw:hover .la-refresh-cw__fx-bloom, .la-refresh-cw.la-on .la-refresh-cw__fx-bloom { animation: la-refresh-cw-bloom 1.5s both; }
.la-refresh-cw:hover .la-refresh-cw__fx-leaf, .la-refresh-cw.la-on .la-refresh-cw__fx-leaf { animation: la-refresh-cw-leaf 1.5s both; }
@keyframes la-refresh-cw-fit {
  0%, 15.33% { transform: none; animation-timing-function: ease-in-out; }
  29.33%, 51.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@keyframes la-refresh-cw-spin {
  0%, 15.33% { transform: none; animation-timing-function: ease-in-out; }
  29.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  66.67% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  66.73%, 100% { transform: none; }
}
@keyframes la-refresh-cw-stem {
  0% { opacity: 0; d: path('M12 15.6C12 14.2 12 12.6 12 11'); animation-timing-function: steps(1, end); }
  2.67%, 16% { opacity: 1; d: path('M12 15.6C12 14.2 12 12.6 12 11'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { opacity: 1; d: path('M12 15.6C11.6 12 12.4 8.8 14.4 12.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67%, 93.33% { opacity: 1; d: path('M12 15.6C12 14.2 12 12.6 12 11'); animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; d: path('M12 15.6C12 14.2 12 12.6 12 11'); }
}
@keyframes la-refresh-cw-bloom {
  0% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 16% { opacity: 1; transform: translate(12px, 10.2px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { opacity: 1; transform: translate(14.4px, 12.3px) scale(0.6) rotate(150deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67% { opacity: 1; transform: translate(12px, 10.2px) scale(1.15) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.33%, 86.67% { opacity: 1; transform: translate(12px, 10.2px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { opacity: 1; transform: translate(12px, 15px) scale(0.2) rotate(0deg); animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; transform: translate(12px, 15px) scale(0.2) rotate(0deg); }
}
@keyframes la-refresh-cw-leaf {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.67%, 53.33% { opacity: 1; transform: rotate(50deg) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67%, 86.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  93.4%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw .la-refresh-cw__fit, .la-refresh-cw .la-refresh-cw__spin, .la-refresh-cw .la-refresh-cw__fx-stem, .la-refresh-cw .la-refresh-cw__fx-bloom, .la-refresh-cw .la-refresh-cw__fx-leaf { animation: none !important; } }
`

export function RefreshCwIcon({ size = 24, animate, className, ...props }: RefreshCwIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const flowerId = `la-refresh-cw-flower-${uid}`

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
      className={`la-refresh-cw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={flowerId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-refresh-cw__fx-bloom" r=".8" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-refresh-cw__fit">
        <g className="la-refresh-cw__spin">
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </g>
      </g>
      <g mask={`url(#${flowerId})`}>
        <path className="la-refresh-cw__fx-stem" strokeWidth={1.5} d="M12 15.6C12 14.2 12 12.6 12 11" />
        <path className="la-refresh-cw__fx-leaf" fill="currentColor" stroke="none" d="M12 15.4c0-1.5 1.1-2.4 2.9-2.4 0 1.7-1.2 2.5-2.9 2.4z" />
        <path className="la-refresh-cw__fx-bloom" fill="currentColor" stroke="none" d="M1.25 -1.50a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.68 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM2.13 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM0.37 1.21a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM-0.18 -0.46a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0z" />
      </g>
    </svg>
  )
}

export default RefreshCwIcon
