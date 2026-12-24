import { type SVGProps, useId } from 'react'

export interface Layers2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Printed: the top sheet is inked solid black, comes down flat on the sheet below, and when it is peeled up again it
// is blank and has left all its ink on the lower one, which dries away.
const css = `
.la-layers-2 .la-layers-2__fx-ink { opacity: 0; transform: translate(0px, -15px); }
.la-layers-2 .la-layers-2__fx-dry { opacity: 0; }
.la-layers-2 .la-layers-2__fx-wet { opacity: 0; }
.la-layers-2 .la-layers-2__fx-print { opacity: 0; }
.la-layers-2:hover .la-layers-2__top, .la-layers-2.la-on .la-layers-2__top { animation: la-layers-2-press 1.25s both; }
.la-layers-2:hover .la-layers-2__pile, .la-layers-2.la-on .la-layers-2__pile { animation: la-layers-2-thud 1.25s both; }
.la-layers-2:hover .la-layers-2__fx-ink, .la-layers-2.la-on .la-layers-2__fx-ink { animation: la-layers-2-ink 1.25s both; }
.la-layers-2:hover .la-layers-2__fx-dry, .la-layers-2.la-on .la-layers-2__fx-dry { animation: la-layers-2-dry 1.25s both; }
.la-layers-2:hover .la-layers-2__fx-wet, .la-layers-2.la-on .la-layers-2__fx-wet { animation: la-layers-2-wet-show 1.25s both; }
.la-layers-2:hover .la-layers-2__fx-print, .la-layers-2.la-on .la-layers-2__fx-print { animation: la-layers-2-print-show 1.25s both; }
@keyframes la-layers-2-press {
  0% { transform: none; animation-timing-function: linear; }
  21.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { transform: translate(0px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translate(0px, 8px); animation-timing-function: linear; }
  44.8% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8%, 100% { transform: none; }
}
@keyframes la-layers-2-thud {
  0% { transform: none; animation-timing-function: linear; }
  35.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-layers-2-ink {
  0% { opacity: 1; transform: translate(0px, -15px); animation-timing-function: linear; }
  2.4% { opacity: 1; transform: translate(0px, -15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-layers-2-dry {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { opacity: 1; transform: translate(0px, 15px); }
}
@keyframes la-layers-2-wet-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 0; }
}
@keyframes la-layers-2-print-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-2 .la-layers-2__top, .la-layers-2 .la-layers-2__pile, .la-layers-2 .la-layers-2__fx-ink, .la-layers-2 .la-layers-2__fx-dry, .la-layers-2 .la-layers-2__fx-wet, .la-layers-2 .la-layers-2__fx-print { animation: none !important; } }
`

export function Layers2Icon({ size = 24, animate, className, ...props }: Layers2IconProps) {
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
      className={`la-layers-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-layers-2-inked-${uid}`}>
          <path className="la-layers-2__fx-ink" d="M0 .5h24v15H0z" />
        </clipPath>
        <clipPath id={`la-layers-2-drying-${uid}`}>
          <path className="la-layers-2__fx-dry" d="M0 8.5h24v15H0z" />
        </clipPath>
        <mask id={`la-layers-2-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-layers-2__top">
            <path fill="#000" stroke="#000" strokeWidth={4.4} d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
          </g>
        </mask>
      </defs>
      <g className="la-layers-2__pile">
        <g mask={`url(#la-layers-2-behind-${uid})`}>
          <path d="m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845" />
          <g clipPath={`url(#la-layers-2-drying-${uid})`}>
            <path className="la-layers-2__fx-print" fill="currentColor" d="M13 21.74a2 2 0 0 1-2 0L2.5 16.87a1 1 0 0 1 0-1.74L11 10.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
          </g>
        </g>
        <g className="la-layers-2__top">
          <path d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
          <g clipPath={`url(#la-layers-2-inked-${uid})`}>
            <path className="la-layers-2__fx-wet" fill="currentColor" d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default Layers2Icon
