import { useId, type SVGProps } from 'react'

export interface StickyNotesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more off the pad: the front note goes back onto the one behind, edge to edge, so there is a single stack; then it is
// peeled off again and slapped down next to it, and the blow knocks the pair.
// A mask riding with the front note keeps the back one hidden wherever the front one covers it, and it goes out in
// one step before only a sliver of it is left.
const css = `
.la-sticky-notes__fx-cover { opacity: 0; }
.la-sticky-notes:hover .la-sticky-notes__both, .la-sticky-notes.la-on .la-sticky-notes__both { animation: la-sticky-notes-knock 1s linear both; }
.la-sticky-notes:hover .la-sticky-notes__fx-cover, .la-sticky-notes.la-on .la-sticky-notes__fx-cover { animation: la-sticky-notes-show 1s linear both, la-sticky-notes-move 1s linear both; }
.la-sticky-notes:hover .la-sticky-notes__back, .la-sticky-notes.la-on .la-sticky-notes__back { animation: la-sticky-notes-under 1s linear both; }
.la-sticky-notes:hover .la-sticky-notes__front, .la-sticky-notes.la-on .la-sticky-notes__front { animation: la-sticky-notes-move 1s linear both; }
@keyframes la-sticky-notes-move {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 40% { transform: translate(6px, -6px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  56%, 100% { transform: none; }
}
@keyframes la-sticky-notes-show {
  0% { opacity: 0; }
  .1%, 56% { opacity: 1; }
  56.1%, 100% { opacity: 0; }
}
@keyframes la-sticky-notes-under {
  0%, 11% { opacity: 1; }
  11.1%, 52.2% { opacity: 0; }
  52.3%, 100% { opacity: 1; }
}
@keyframes la-sticky-notes-knock {
  0%, 56% { transform: none; }
  56.1%, 65% { transform: translate(-1px, 1px); animation-timing-function: ease-out; }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-notes .la-sticky-notes__both, .la-sticky-notes .la-sticky-notes__fx-cover, .la-sticky-notes .la-sticky-notes__back, .la-sticky-notes .la-sticky-notes__front { animation: none !important; } }
`

export function StickyNotesIcon({ size = 24, animate, className, ...props }: StickyNotesIconProps) {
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
      className={`la-sticky-notes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-sticky-notes-behind-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-sticky-notes__fx-cover" d="M10 8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-sticky-notes__both">
        <g className="la-sticky-notes__back" mask={`url(#la-sticky-notes-behind-${id})`}>
          <path d="M8 4a2 2 0 0 1 2-2h6a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 22 8v6a2 2 0 0 1-2 2" />
          <path d="M16 2v5a1 1 0 0 0 1 1h5" />
        </g>
        <g className="la-sticky-notes__front">
          <path d="M10 8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" />
          <path d="M10 8v5a1 1 0 0 0 1 1h5" />
        </g>
      </g>
    </svg>
  )
}

export default StickyNotesIcon
