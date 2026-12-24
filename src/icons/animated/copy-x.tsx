import { type SVGProps, useId } from 'react'

export interface CopyXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bad copy: the X is lifted and slammed onto the front sheet, which is crumpled into a ball and thrown away; then a
// fresh copy appears on the original, is pulled off and laid in its place.
const css = `
.la-copy-x { overflow: visible; }
.la-copy-x__sheet { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-x__x { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-x__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-copy-x:hover .la-copy-x__sheet, .la-copy-x.la-on .la-copy-x__sheet { animation: la-copy-x-sheet 1.03s both; }
.la-copy-x:hover .la-copy-x__page, .la-copy-x.la-on .la-copy-x__page { animation: la-copy-x-page 1.03s both; }
.la-copy-x:hover .la-copy-x__x, .la-copy-x.la-on .la-copy-x__x { animation: la-copy-x-x 1.03s both; }
.la-copy-x:hover .la-copy-x__fx-ball, .la-copy-x.la-on .la-copy-x__fx-ball { animation: la-copy-x-ball 1.03s both; }
@keyframes la-copy-x-sheet {
  0%, 21.36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.24% { transform: translate(1px, 1px); animation-timing-function: steps(1, end); }
  54.37% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  68.93% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.35%, 100% { transform: none; }
}
@keyframes la-copy-x-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.13% { opacity: 0; animation-timing-function: steps(1, end); }
  54.37%, 100% { opacity: 1; }
}
@keyframes la-copy-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.65% { transform: translate(-0.6px, -1.3px) rotate(-28deg); }
  16.02% { transform: translate(-0.6px, -1.3px) rotate(-28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.36%, 100% { transform: none; }
}
@keyframes la-copy-x-ball {
  0% { opacity: 0; transform: translate(15px, 15px); animation-timing-function: steps(1, end); }
  29.13% { opacity: 1; transform: translate(15px, 15px) scale(1.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.92% { opacity: 1; transform: translate(15px, 14.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.34% { opacity: 1; transform: translate(17px, 32px) rotate(80deg); animation-timing-function: steps(1, end); }
  55.44%, 100% { opacity: 0; transform: translate(17px, 32px) rotate(80deg); }
}
@media (prefers-reduced-motion: reduce) { .la-copy-x .la-copy-x__sheet, .la-copy-x .la-copy-x__page, .la-copy-x .la-copy-x__x, .la-copy-x .la-copy-x__fx-ball { animation: none !important; } }
`

export function CopyXIcon({ size = 24, animate, className, ...props }: CopyXIconProps) {
  const id = `la-copy-x-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-copy-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-crease`} maskUnits="userSpaceOnUse" x="-8" y="-8" width="16" height="16">
          <rect x="-8" y="-8" width="16" height="16" fill="#fff" stroke="none" />
          <path d="M-3.1-1.2-.9-2.1.8.1 3.1-1M-1.9 2.2.3 2.7 2 1.7" stroke="#000" strokeWidth={1.4} />
        </mask>
      </defs>
      <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
      <g className="la-copy-x__sheet">
        <g className="la-copy-x__page">
          <rect x="8" y="8" width="14" height="14" rx="2" />
          <g className="la-copy-x__x">
            <path d="m12.5 12.5 5 5" />
            <path d="m12.5 17.5 5-5" />
          </g>
        </g>
      </g>
      <g className="la-copy-x__fx-ball">
        <path className="la-copy-x__fx-ball-paper" mask={`url(#${id}-crease)`} fill="currentColor" d="M-2.8-3.9-.6-4.8 2-3.8 3.9-3.6 4.2-.9 5 1.4 2.9 3.3 1.4 4.8-1.4 4.1-3.5 3.9-4.1 1.4-5-1.1z" />
      </g>
    </svg>
  )
}

export default CopyXIcon
