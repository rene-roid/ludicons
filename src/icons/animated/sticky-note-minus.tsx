import { useId, type SVGProps } from 'react'

export interface StickyNoteMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped on the wall: the note is peeled off and tips back, then a hand smacks it down so hard that its folded corner
// is pressed dead flat. While it is off the wall the minus hops up onto the paper, and then it is
// struck down into its corner and knocks the note; after that the pressed corner curls up again.
// The corner is exact: while it is flat the outline is Lucide's own two corner arcs slid together into one round corner
// (a mask hides the real one), and the crease grows back out of it.
const css = `
.la-sticky-note-minus__note { transform-box: view-box; transform-origin: 12px 12px; }
.la-sticky-note-minus__fx-cut, .la-sticky-note-minus__fx-corner { opacity: 0; }
.la-sticky-note-minus__fx-corner-mid { transform-box: view-box; transform-origin: 18.5px 5.5px; }
.la-sticky-note-minus:hover .la-sticky-note-minus__note, .la-sticky-note-minus.la-on .la-sticky-note-minus__note { animation: la-sticky-note-minus-slap 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fold, .la-sticky-note-minus.la-on .la-sticky-note-minus__fold { animation: la-sticky-note-minus-away 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-cut, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-cut { animation: la-sticky-note-minus-show 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-corner, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-corner { animation: la-sticky-note-minus-show 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-corner-top, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-corner-top { animation: la-sticky-note-minus-top 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-corner-side, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-corner-side { animation: la-sticky-note-minus-side 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-corner-mid, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-corner-mid { animation: la-sticky-note-minus-mid 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-corner-crease, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-corner-crease { animation: la-sticky-note-minus-crease 1.1s linear both, la-sticky-note-minus-crease-off 1.1s linear both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__symbol, .la-sticky-note-minus.la-on .la-sticky-note-minus__symbol { animation: la-sticky-note-minus-jab 1.1s linear both; }
@keyframes la-sticky-note-minus-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 29% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: translateY(1px); animation-timing-function: ease-out; }
  47%, 53.9% { transform: none; }
  54%, 59% { transform: translate(1px, 1px); animation-timing-function: ease-out; }
  72%, 100% { transform: none; }
}
@keyframes la-sticky-note-minus-show {
  0%, 37% { opacity: 0; }
  37.1%, 96% { opacity: 1; }
  96.1%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-away {
  0%, 37% { opacity: 1; }
  37.1%, 96% { opacity: 0; }
  96.1%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-minus-top {
  0%, 37% { transform: none; animation-timing-function: linear; }
  42%, 59% { transform: translateX(3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-sticky-note-minus-side {
  0%, 37% { transform: none; animation-timing-function: linear; }
  42%, 59% { transform: translateY(-3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-sticky-note-minus-crease {
  0%, 37% { transform: none; animation-timing-function: linear; }
  42%, 59% { transform: translate(3.588px, -3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-sticky-note-minus-crease-off {
  0%, 39% { opacity: 1; }
  39.1%, 70.7% { opacity: 0; }
  70.8%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-minus-mid {
  0%, 37% { transform: translate(0px, 0px) rotate(45deg) scaleX(1) rotate(-45deg); animation-timing-function: linear; }
  42%, 59% { transform: translate(1.794px, -1.794px) rotate(45deg) scaleX(0) rotate(-45deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  96%, 100% { transform: translate(0px, 0px) rotate(45deg) scaleX(1) rotate(-45deg); }
}
@keyframes la-sticky-note-minus-jab {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 44% { transform: translate(-6.5px, -5.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-minus .la-sticky-note-minus__note, .la-sticky-note-minus .la-sticky-note-minus__fold, .la-sticky-note-minus .la-sticky-note-minus__fx-cut, .la-sticky-note-minus .la-sticky-note-minus__fx-corner, .la-sticky-note-minus .la-sticky-note-minus__fx-corner-top, .la-sticky-note-minus .la-sticky-note-minus__fx-corner-side, .la-sticky-note-minus .la-sticky-note-minus__fx-corner-mid, .la-sticky-note-minus .la-sticky-note-minus__fx-corner-crease, .la-sticky-note-minus .la-sticky-note-minus__symbol { animation: none !important; } }
`

export function StickyNoteMinusIcon({ size = 24, animate, className, ...props }: StickyNoteMinusIconProps) {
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
      className={`la-sticky-note-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-sticky-note-minus-sheet-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-sticky-note-minus__fx-cut" x="15" y="0" width="9" height="8.75" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-sticky-note-minus-inside-${id}`}>
          <path d="M0 3h21v21H0z" />
        </clipPath>
      </defs>
      <g className="la-sticky-note-minus__note">
        <path mask={`url(#la-sticky-note-minus-sheet-${id})`} d="M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
        <path className="la-sticky-note-minus__fold" d="M15 3v5a1 1 0 0 0 1 1h5" />
        <g className="la-sticky-note-minus__fx-corner">
          <g clipPath={`url(#la-sticky-note-minus-inside-${id})`}>
            <path className="la-sticky-note-minus__fx-corner-crease" d="M15 3v5a1 1 0 0 0 1 1h5" />
          </g>
          <path className="la-sticky-note-minus__fx-corner-top" d="M11 3h4a2.4 2.4 0 0 1 1.706.706" />
          <path className="la-sticky-note-minus__fx-corner-mid" d="m16.706 3.706 3.588 3.588" />
          <path className="la-sticky-note-minus__fx-corner-side" d="M20.294 7.294A2.4 2.4 0 0 1 21 9v3.356" />
        </g>
        <path className="la-sticky-note-minus__symbol" d="M21 18h-6" />
      </g>
    </svg>
  )
}

export default StickyNoteMinusIcon
