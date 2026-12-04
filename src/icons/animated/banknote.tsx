import type { SVGProps } from 'react'

export interface BanknoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Freshly minted: the press rises and lifts the medallion up off the note (the old dots are pulled away with it),
// hangs a beat, then strikes it back down hard into the paper; the note jolts under the blow and the two
// dots pop on like wet ink, one after the other. Lucide draws both dots as one path, so two stand-ins play them.
const css = `
.la-banknote .la-banknote__fx-dot-l, .la-banknote .la-banknote__fx-dot-r { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-banknote .la-banknote__note { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote .la-banknote__medal { transform-box: fill-box; transform-origin: center; }
.la-banknote:hover .la-banknote__note, .la-banknote.la-on .la-banknote__note { animation: la-banknote-jolt 1s both; }
.la-banknote:hover .la-banknote__medal, .la-banknote.la-on .la-banknote__medal { animation: la-banknote-medal 1s both; }
.la-banknote:hover .la-banknote__dots, .la-banknote.la-on .la-banknote__dots { animation: la-banknote-hide 1s steps(1, end) both; }
.la-banknote:hover .la-banknote__fx-dot-l, .la-banknote.la-on .la-banknote__fx-dot-l { animation: la-banknote-show 1s steps(1, end) both, la-banknote-ink-l 1s both; }
.la-banknote:hover .la-banknote__fx-dot-r, .la-banknote.la-on .la-banknote__fx-dot-r { animation: la-banknote-show 1s steps(1, end) both, la-banknote-ink-r 1s both; }
@keyframes la-banknote-hide { from { opacity: 0; } to { opacity: 1; } }
@keyframes la-banknote-show { from { opacity: 1; } to { opacity: 0; } }
@keyframes la-banknote-jolt {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: translateY(1px); animation-timing-function: ease-out; }
  54% { transform: translateY(-.4px); animation-timing-function: ease-in-out; }
  61% { transform: translateY(.15px); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}
@keyframes la-banknote-medal {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7% { transform: translateY(.3px) scale(.9); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  30% { transform: translateY(-2.5px) scale(1.2); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-2.8px) scale(1.22); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  44% { transform: translateY(.4px) scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(-.2px) scale(1.08); animation-timing-function: ease-in-out; }
  60% { transform: scale(.97); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}
@keyframes la-banknote-ink-l {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  23%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  64% { transform: scale(.8); animation-timing-function: ease-in-out; }
  70% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-banknote-ink-r {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26%, 60% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  74% { transform: scale(.8); animation-timing-function: ease-in-out; }
  80% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote .la-banknote__note, .la-banknote .la-banknote__medal, .la-banknote .la-banknote__dots, .la-banknote .la-banknote__fx-dot-l, .la-banknote .la-banknote__fx-dot-r { animation: none !important; } }
`

export function BanknoteIcon({ size = 24, animate, className, ...props }: BanknoteIconProps) {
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
      className={`la-banknote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banknote__note">
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle className="la-banknote__medal" cx="12" cy="12" r="2" />
        <path className="la-banknote__dots" d="M6 12h.01M18 12h.01" />
        <path className="la-banknote__fx-dot-l" d="M6 12h.01" />
        <path className="la-banknote__fx-dot-r" d="M18 12h.01" />
      </g>
    </svg>
  )
}

export default BanknoteIcon
