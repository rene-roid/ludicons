import type { SVGProps } from 'react'

export interface BanknoteXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Freshly minted, like banknote: the X is snatched off as the press lifts the medallion up off the note, the medallion is
// struck back down so the note jolts, and the dots pop on like ink; then the note is caught as a counterfeit: the X is
// stamped on hard from above with a twist, and the note shudders "no" from side to side.
const css = `
.la-banknote-x { overflow: visible; }
.la-banknote-x .la-banknote-x__note { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-x .la-banknote-x__medal, .la-banknote-x .la-banknote-x__dot-l, .la-banknote-x .la-banknote-x__dot-r, .la-banknote-x .la-banknote-x__x { transform-box: fill-box; transform-origin: center; }
.la-banknote-x:hover .la-banknote-x__shake, .la-banknote-x.la-on .la-banknote-x__shake { animation: la-banknote-x-no 1.25s both; }
.la-banknote-x:hover .la-banknote-x__slam, .la-banknote-x.la-on .la-banknote-x__slam { animation: la-banknote-x-slam 1.25s both; }
.la-banknote-x:hover .la-banknote-x__note, .la-banknote-x.la-on .la-banknote-x__note { animation: la-banknote-x-jolt 1.25s both; }
.la-banknote-x:hover .la-banknote-x__medal, .la-banknote-x.la-on .la-banknote-x__medal { animation: la-banknote-x-medal 1.25s both; }
.la-banknote-x:hover .la-banknote-x__dot-l, .la-banknote-x.la-on .la-banknote-x__dot-l { animation: la-banknote-x-ink-l 1.25s both; }
.la-banknote-x:hover .la-banknote-x__dot-r, .la-banknote-x.la-on .la-banknote-x__dot-r { animation: la-banknote-x-ink-r 1.25s both; }
.la-banknote-x:hover .la-banknote-x__x, .la-banknote-x.la-on .la-banknote-x__x { animation: la-banknote-x-stamp 1.25s both; }
@keyframes la-banknote-x-jolt {
  0%, 35.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.6% { transform: translateY(1px); animation-timing-function: ease-out; }
  43.2% { transform: translateY(-.4px); animation-timing-function: ease-in-out; }
  48.8% { transform: translateY(.15px); animation-timing-function: ease-in-out; }
  54.4%, 100% { transform: none; }
}
@keyframes la-banknote-x-medal {
  0% { transform: none; animation-timing-function: ease-in-out; }
  5.6% { transform: translateY(.3px) scale(.9); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  24% { transform: translateY(-2.5px) scale(1.2); animation-timing-function: ease-in-out; }
  30.4% { transform: translateY(-2.8px) scale(1.22); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  35.2% { transform: translateY(.4px) scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.6% { transform: translateY(-.2px) scale(1.08); animation-timing-function: ease-in-out; }
  48% { transform: scale(.97); animation-timing-function: ease-in-out; }
  54.4%, 100% { transform: none; }
}
@keyframes la-banknote-x-ink-l {
  0%, 7.2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  18.4%, 40% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.6% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  51.2% { transform: scale(.8); animation-timing-function: ease-in-out; }
  56% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  60.8%, 100% { transform: none; }
}
@keyframes la-banknote-x-ink-r {
  0%, 9.6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20.8%, 48% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.6% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  59.2% { transform: scale(.8); animation-timing-function: ease-in-out; }
  64% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  68.8%, 100% { transform: none; }
}
@keyframes la-banknote-x-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.2% { transform: scale(0) rotate(-40deg); opacity: 1; }
  11.28%, 60% { transform: scale(2.6) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  61.2% { opacity: 1; }
  67.2% { transform: scale(.85); animation-timing-function: ease-out; }
  73.6% { transform: scale(1.12) rotate(4deg); animation-timing-function: ease-in-out; }
  80.8% { transform: scale(.96) rotate(-1deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; opacity: 1; }
}
@keyframes la-banknote-x-no {
  0%, 67.2% { transform: none; animation-timing-function: ease-in-out; }
  72% { transform: translateX(-1.1px); animation-timing-function: ease-in-out; }
  76.8% { transform: translateX(1px); animation-timing-function: ease-in-out; }
  81.6% { transform: translateX(-.7px); animation-timing-function: ease-in-out; }
  86.4% { transform: translateX(.4px); animation-timing-function: ease-in-out; }
  91.2% { transform: translateX(-.15px); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-banknote-x-slam {
  0%, 66.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { transform: translateY(.5px); animation-timing-function: ease-out; }
  73.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-x .la-banknote-x__shake, .la-banknote-x .la-banknote-x__slam, .la-banknote-x .la-banknote-x__note, .la-banknote-x .la-banknote-x__medal, .la-banknote-x .la-banknote-x__dot-l, .la-banknote-x .la-banknote-x__dot-r, .la-banknote-x .la-banknote-x__x { animation: none !important; } }
`

export function BanknoteXIcon({ size = 24, animate, className, ...props }: BanknoteXIconProps) {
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
      className={`la-banknote-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banknote-x__shake">
        <g className="la-banknote-x__slam">
          <g className="la-banknote-x__note">
            <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
            <path className="la-banknote-x__dot-r" d="M18 12h.01" />
            <path className="la-banknote-x__dot-l" d="M6 12h.01" />
            <circle className="la-banknote-x__medal" cx="12" cy="12" r="2" />
            <g className="la-banknote-x__x">
              <path d="m17 17 5 5" />
              <path d="m22 17-5 5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BanknoteXIcon
