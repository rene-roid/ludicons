import { type SVGProps, useId } from 'react'

export interface BoxDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Some assembly required: the dashes are only the plan, and the real box is put together on it, one solid side
// slamming in from the left, one from the right and the lid from above. It stands there finished for a moment, then
// comes apart again into its plan. Each side clears the dashes under it, so the seams stay open.
const css = `
.la-box-dashed { overflow: visible; }
.la-box-dashed .la-box-dashed__fx-left { opacity: 0; }
.la-box-dashed .la-box-dashed__fx-right { opacity: 0; }
.la-box-dashed .la-box-dashed__fx-lid { opacity: 0; }
.la-box-dashed .la-box-dashed__clear-l { opacity: 0; }
.la-box-dashed .la-box-dashed__clear-r { opacity: 0; }
.la-box-dashed .la-box-dashed__clear-t { opacity: 0; }
.la-box-dashed:hover .la-box-dashed__fx-left, .la-box-dashed.la-on .la-box-dashed__fx-left { animation: la-box-dashed-left 1.15s both; }
.la-box-dashed:hover .la-box-dashed__fx-right, .la-box-dashed.la-on .la-box-dashed__fx-right { animation: la-box-dashed-right 1.15s both; }
.la-box-dashed:hover .la-box-dashed__fx-lid, .la-box-dashed.la-on .la-box-dashed__fx-lid { animation: la-box-dashed-lid 1.15s both; }
.la-box-dashed:hover .la-box-dashed__clear-l, .la-box-dashed.la-on .la-box-dashed__clear-l { animation: la-box-dashed-cl 1.15s steps(1, end) both; }
.la-box-dashed:hover .la-box-dashed__clear-r, .la-box-dashed.la-on .la-box-dashed__clear-r { animation: la-box-dashed-cr 1.15s steps(1, end) both; }
.la-box-dashed:hover .la-box-dashed__clear-t, .la-box-dashed.la-on .la-box-dashed__clear-t { animation: la-box-dashed-ct 1.15s steps(1, end) both; }
.la-box-dashed:hover .la-box-dashed__bump, .la-box-dashed.la-on .la-box-dashed__bump { animation: la-box-dashed-bump 1.15s both; }
@keyframes la-box-dashed-left {
  0% { opacity: 0; transform: translate(-8px, 5px); animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; transform: translate(-8px, 5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.78%, 74.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.57% { opacity: 1; transform: translate(-8px, 5px); animation-timing-function: steps(1, end); }
  89.65%, 100% { opacity: 0; transform: translate(-8px, 5px); }
}
@keyframes la-box-dashed-right {
  0% { opacity: 0; transform: translate(8px, 5px); animation-timing-function: steps(1, end); }
  16.52% { opacity: 1; transform: translate(8px, 5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.83%, 74.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.57% { opacity: 1; transform: translate(8px, 5px); animation-timing-function: steps(1, end); }
  89.65%, 100% { opacity: 0; transform: translate(8px, 5px); }
}
@keyframes la-box-dashed-lid {
  0% { opacity: 0; transform: translateY(-10px); animation-timing-function: steps(1, end); }
  29.57% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87%, 74.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.57% { opacity: 1; transform: translateY(-10px); animation-timing-function: steps(1, end); }
  89.65%, 100% { opacity: 0; transform: translateY(-10px); }
}
@keyframes la-box-dashed-cl {
  0% { opacity: 0; }
  13.91% { opacity: 1; }
  78.26% { opacity: 0; }
}
@keyframes la-box-dashed-cr {
  0% { opacity: 0; }
  26.96% { opacity: 1; }
  78.26% { opacity: 0; }
}
@keyframes la-box-dashed-ct {
  0% { opacity: 0; }
  40% { opacity: 1; }
  78.26% { opacity: 0; }
}
@keyframes la-box-dashed-bump {
  0%, 40.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-box-dashed .la-box-dashed__fx-left, .la-box-dashed .la-box-dashed__fx-right, .la-box-dashed .la-box-dashed__fx-lid, .la-box-dashed .la-box-dashed__clear-l, .la-box-dashed .la-box-dashed__clear-r, .la-box-dashed .la-box-dashed__clear-t, .la-box-dashed .la-box-dashed__bump { animation: none !important; } }
`

export function BoxDashedIcon({ size = 24, animate, className, ...props }: BoxDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const planId = `la-box-dashed-plan-${uid}`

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
      className={`la-box-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={planId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-box-dashed__clear-l" d="M3 9.06 10.2 13.06V20.9L3.4 17.1Q3 16.9 3 16.4z" fill="#000" stroke="#000" strokeWidth={5.4} />
          <path className="la-box-dashed__clear-r" d="M21 9.06 13.8 13.06V20.9L20.6 17.1Q21 16.9 21 16.4z" fill="#000" stroke="#000" strokeWidth={5.4} />
          <path className="la-box-dashed__clear-t" d="M12 2.1 19.15 5.97 12 9.94 4.85 5.97z" fill="#000" stroke="#000" strokeWidth={5.4} />
        </mask>
      </defs>
      <g mask={`url(#${planId})`}>
        <path d="M12 12v3" />
        <path d="M12 22v-3" />
        <path d="m18.268 18.732 1.732-1a2 2 0 0 0 1-1.733V14" />
        <path d="M20.7 7 18 8.552" />
        <path d="M21 10V8a2 2 0 0 0-1-1.73l-1.732-1" />
        <path d="M3 10V8a2 2 0 0 1 1-1.73l1.732-1" />
        <path d="M3.3 7 6 8.552" />
        <path d="m5.732 18.732-1.732-1A2 2 0 0 1 3 16v-2" />
        <path d="m9.268 20.732 1.732 1a2 2 0 0 0 2-.002l1.732-.998" />
        <path d="m9.268 3.27 1.732-1a2 2 0 0 1 2 0l1.732 1" />
        <path d="m9.468 10.54 2.533 1.462 2.533-1.463" />
      </g>
      <g className="la-box-dashed__bump">
        <path className="la-box-dashed__fx-left" d="M3 9.06 10.2 13.06V20.9L3.4 17.1Q3 16.9 3 16.4z" fill="currentColor" />
        <path className="la-box-dashed__fx-right" d="M21 9.06 13.8 13.06V20.9L20.6 17.1Q21 16.9 21 16.4z" fill="currentColor" />
        <path className="la-box-dashed__fx-lid" d="M12 2.1 19.15 5.97 12 9.94 4.85 5.97z" fill="currentColor" />
      </g>
    </svg>
  )
}

export default BoxDashedIcon
