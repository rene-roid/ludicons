import { useId, type SVGProps } from 'react'

export interface StickerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped on: the sticker is peeled off, tips over and is smacked down flat, eyes squeezed shut for the blow; then the
// pressed corner curls up again, and the face looks up at it.
// The corner is exact: while it is flat the outline is Lucide's own two corner arcs slid together into one round corner
// (a mask hides the real one), and the crease grows back out of it.
const css = `
.la-sticker__note { transform-box: view-box; transform-origin: 12px 12px; }
.la-sticker__fx-squint { opacity: 0; }
.la-sticker__fx-cut, .la-sticker__fx-corner { opacity: 0; }
.la-sticker__fx-corner-mid { transform-box: view-box; transform-origin: 18.5px 5.5px; }
.la-sticker:hover .la-sticker__note, .la-sticker.la-on .la-sticker__note { animation: la-sticker-slap 1.2s linear both; }
.la-sticker:hover .la-sticker__eyes, .la-sticker.la-on .la-sticker__eyes { animation: la-sticker-eyes 1.2s steps(1, end) both; }
.la-sticker:hover .la-sticker__fx-squint, .la-sticker.la-on .la-sticker__fx-squint { animation: la-sticker-squint 1.2s steps(1, end) both; }
.la-sticker:hover .la-sticker__face, .la-sticker.la-on .la-sticker__face { animation: la-sticker-glance 1.2s linear both; }
.la-sticker:hover .la-sticker__fold, .la-sticker.la-on .la-sticker__fold { animation: la-sticker-away 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-cut, .la-sticker.la-on .la-sticker__fx-cut { animation: la-sticker-show 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-corner, .la-sticker.la-on .la-sticker__fx-corner { animation: la-sticker-show 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-corner-top, .la-sticker.la-on .la-sticker__fx-corner-top { animation: la-sticker-top 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-corner-side, .la-sticker.la-on .la-sticker__fx-corner-side { animation: la-sticker-side 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-corner-mid, .la-sticker.la-on .la-sticker__fx-corner-mid { animation: la-sticker-mid 1.2s linear both; }
.la-sticker:hover .la-sticker__fx-corner-crease, .la-sticker.la-on .la-sticker__fx-corner-crease { animation: la-sticker-crease 1.2s linear both, la-sticker-crease-off 1.2s linear both; }
@keyframes la-sticker-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 28% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 44% { transform: translateY(1px); animation-timing-function: ease-out; }
  54%, 100% { transform: none; }
}
@keyframes la-sticker-eyes {
  0% { opacity: 1; }
  28% { opacity: 0; }
  54%, 100% { opacity: 1; }
}
@keyframes la-sticker-squint {
  0% { opacity: 0; }
  28% { opacity: 1; }
  54%, 100% { opacity: 0; }
}
@keyframes la-sticker-glance {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 78% { transform: translate(2px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-sticker-show {
  0%, 36% { opacity: 0; }
  36.1%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-sticker-away {
  0%, 36% { opacity: 1; }
  36.1%, 90% { opacity: 0; }
  90.1%, 100% { opacity: 1; }
}
@keyframes la-sticker-top {
  0%, 36% { transform: none; animation-timing-function: linear; }
  41%, 56% { transform: translateX(3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sticker-side {
  0%, 36% { transform: none; animation-timing-function: linear; }
  41%, 56% { transform: translateY(-3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sticker-crease {
  0%, 36% { transform: none; animation-timing-function: linear; }
  41%, 56% { transform: translate(3.588px, -3.588px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sticker-crease-off {
  0%, 38% { opacity: 1; }
  38.1%, 66.7% { opacity: 0; }
  66.8%, 100% { opacity: 1; }
}
@keyframes la-sticker-mid {
  0%, 36% { transform: translate(0px, 0px) rotate(45deg) scaleX(1) rotate(-45deg); animation-timing-function: linear; }
  41%, 56% { transform: translate(1.794px, -1.794px) rotate(45deg) scaleX(0) rotate(-45deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  90%, 100% { transform: translate(0px, 0px) rotate(45deg) scaleX(1) rotate(-45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-sticker .la-sticker__note, .la-sticker .la-sticker__eyes, .la-sticker .la-sticker__fx-squint, .la-sticker .la-sticker__face, .la-sticker .la-sticker__fold, .la-sticker .la-sticker__fx-cut, .la-sticker .la-sticker__fx-corner, .la-sticker .la-sticker__fx-corner-top, .la-sticker .la-sticker__fx-corner-side, .la-sticker .la-sticker__fx-corner-mid, .la-sticker .la-sticker__fx-corner-crease { animation: none !important; } }
`

export function StickerIcon({ size = 24, animate, className, ...props }: StickerIconProps) {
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
      className={`la-sticker${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-sticker-sheet-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-sticker__fx-cut" x="15" y="0" width="9" height="8.3" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-sticker-inside-${id}`}>
          <path d="M0 3h21v21H0z" />
        </clipPath>
      </defs>
      <g className="la-sticker__note">
        <path mask={`url(#la-sticker-sheet-${id})`} d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
        <path className="la-sticker__fold" d="M15 3v5a1 1 0 0 0 1 1h5" />
        <g className="la-sticker__fx-corner">
          <g clipPath={`url(#la-sticker-inside-${id})`}>
            <path className="la-sticker__fx-corner-crease" d="M15 3v5a1 1 0 0 0 1 1h5" />
          </g>
          <path className="la-sticker__fx-corner-top" d="M11 3h4a2.4 2.4 0 0 1 1.706.706" />
          <path className="la-sticker__fx-corner-mid" d="m16.706 3.706 3.588 3.588" />
          <path className="la-sticker__fx-corner-side" d="M20.294 7.294A2.4 2.4 0 0 1 21 9v3" />
        </g>
        <g className="la-sticker__face">
          <g className="la-sticker__eyes">
            <path d="M8 13h.01" />
            <path d="M16 13h.01" />
          </g>
          <path className="la-sticker__fx-squint" d="M6.8 13h2.4M14.8 13h2.4" />
          <path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1" />
        </g>
      </g>
    </svg>
  )
}

export default StickerIcon
