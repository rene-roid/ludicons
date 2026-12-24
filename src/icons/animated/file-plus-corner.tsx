import type { SVGProps } from 'react'

export interface FilePlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plus one, as in file-plus: the plus comes in from the corner and a 1 pops up beside it, "+1"; then the plus gives a push and the 1
// counts up to a 2, and the plus goes back to its corner. One more.
const css = `
.la-file-plus-corner__plus { transform-box: view-box; transform-origin: 17px 19px; }
.la-file-plus-corner__fx-one, .la-file-plus-corner__fx-two { transform-box: view-box; transform-origin: 15.8px 15px; }
.la-file-plus-corner__fx-one, .la-file-plus-corner__fx-two { opacity: 0; }
.la-file-plus-corner:hover .la-file-plus-corner__plus, .la-file-plus-corner.la-on .la-file-plus-corner__plus { animation: la-file-plus-corner-plus 1.1s both; }
.la-file-plus-corner:hover .la-file-plus-corner__fx-one, .la-file-plus-corner.la-on .la-file-plus-corner__fx-one { animation: la-file-plus-corner-one 1.1s both; }
.la-file-plus-corner:hover .la-file-plus-corner__fx-two, .la-file-plus-corner.la-on .la-file-plus-corner__fx-two { animation: la-file-plus-corner-two 1.1s both; }
@keyframes la-file-plus-corner-plus {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 42% { transform: translate(-8.3px, -4px) scale(0.68); stroke-width: 4; animation-timing-function: ease-in-out; }
  50% { transform: translate(-8.3px, -4px) scale(0.52); stroke-width: 4.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: translate(-8.3px, -4px) scale(0.72); stroke-width: 3.9; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 80% { transform: translate(-8.3px, -4px) scale(0.68); stroke-width: 4; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-file-plus-corner-one {
  0%, 16% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  16.1% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 42% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  51% { opacity: 1; transform: scale(.8); animation-timing-function: steps(1, end); }
  51.1%, 100% { opacity: 0; transform: scale(.8); }
}
@keyframes la-file-plus-corner-two {
  0%, 51% { opacity: 0; transform: scale(.8); animation-timing-function: steps(1, end); }
  51.1% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-file-plus-corner .la-file-plus-corner__plus, .la-file-plus-corner .la-file-plus-corner__fx-one, .la-file-plus-corner .la-file-plus-corner__fx-two { animation: none !important; } }
`

export function FilePlusCornerIcon({ size = 24, animate, className, ...props }: FilePlusCornerIconProps) {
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
      className={`la-file-plus-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-plus-corner__fx-one" strokeWidth={2.8} d="M14.4 12.9 16.4 11.5v7" />
      <path className="la-file-plus-corner__fx-two" strokeWidth={2.6} d="M13.8 13c.2-1.1 1-1.7 1.9-1.7 1.1 0 1.8.8 1.8 1.8 0 1.9-3.7 3-3.7 5.3h3.8" />
      <g className="la-file-plus-corner__plus">
        <path d="M14 19h6" />
        <path d="M17 16v6" />
      </g>
    </svg>
  )
}

export default FilePlusCornerIcon
