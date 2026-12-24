import { type SVGProps, useId } from 'react'

export interface LayoutFreeformIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drag and drop: a mouse pointer comes up to the right tile, grabs it (it goes solid in its grip), drags it down
// into the free corner and lets go, has a look, then changes its mind and drags it back to where it was.
const css = `
.la-layout-freeform .la-layout-freeform__fx-held { opacity: 0; }
.la-layout-freeform .la-layout-freeform__fx-pointer { opacity: 0; }
.la-layout-freeform .la-layout-freeform__fx-pointer { transform-box: view-box; transform-origin: 0px 0px; }
.la-layout-freeform:hover .la-layout-freeform__tile, .la-layout-freeform.la-on .la-layout-freeform__tile { animation: la-layout-freeform-drag 1.35s both; }
.la-layout-freeform:hover .la-layout-freeform__fx-held, .la-layout-freeform.la-on .la-layout-freeform__fx-held { animation: la-layout-freeform-held-show 1.35s both; }
.la-layout-freeform:hover .la-layout-freeform__fx-pointer, .la-layout-freeform.la-on .la-layout-freeform__fx-pointer { animation: la-layout-freeform-pointer 1.35s both; }
@keyframes la-layout-freeform-drag {
  0% { transform: none; animation-timing-function: linear; }
  25.93% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.96% { transform: translate(-0.5px, 10px); animation-timing-function: linear; }
  60% { transform: translate(-0.5px, 10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.04%, 100% { transform: none; }
}
@keyframes la-layout-freeform-held-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.96% { opacity: 1; animation-timing-function: steps(1, end); }
  45.93% { opacity: 0; animation-timing-function: steps(1, end); }
  57.04% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-layout-freeform-pointer {
  0% { opacity: 0; transform: translate(17.6px, 14.8px) scale(.3); animation-timing-function: steps(1, end); }
  3.7% { opacity: 1; transform: translate(17.6px, 14.8px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.37% { opacity: 1; transform: translate(17.6px, 14.8px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.22% { opacity: 1; transform: translate(17px, 7px) scale(1); animation-timing-function: linear; }
  25.93% { opacity: 1; transform: translate(17px, 7px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.96% { opacity: 1; transform: translate(16.5px, 16.2px) scale(1); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(16.5px, 16.2px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.11% { opacity: 1; transform: translate(17.3px, 16.8px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.04% { opacity: 1; transform: translate(16.5px, 16.2px) scale(1); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(16.5px, 16.2px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.04% { opacity: 1; transform: translate(17px, 7px) scale(1); animation-timing-function: linear; }
  80.74% { opacity: 1; transform: translate(17px, 7px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.63% { opacity: 1; transform: translate(17.6px, 14.8px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.56% { opacity: 1; transform: translate(17.6px, 14.8px) scale(.3); animation-timing-function: steps(1, end); }
  95.63%, 100% { opacity: 0; transform: translate(17.6px, 14.8px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-layout-freeform .la-layout-freeform__tile, .la-layout-freeform .la-layout-freeform__fx-held, .la-layout-freeform .la-layout-freeform__fx-pointer { animation: none !important; } }
`

export function LayoutFreeformIcon({ size = 24, animate, className, ...props }: LayoutFreeformIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-layout-freeform${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-layout-freeform-halo-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-layout-freeform__fx-pointer" fill="#000" stroke="#000" strokeWidth={3} d="M0 0 2.1 6.5 3.5 3.8 6.2 2.5z" />
        </mask>
      </defs>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="4" y="14" rx="1" />
      <g mask={`url(#la-layout-freeform-halo-${uid})`}>
        <g className="la-layout-freeform__tile">
          <rect width="7" height="7" x="14" y="4" rx="1" />
          <rect className="la-layout-freeform__fx-held" width="7" height="7" x="14" y="4" rx="1" fill="currentColor" />
        </g>
      </g>
      <path className="la-layout-freeform__fx-pointer" fill="currentColor" strokeWidth={1} d="M0 0 2.1 6.5 3.5 3.8 6.2 2.5z" />
    </svg>
  )
}

export default LayoutFreeformIcon
