import type { SVGProps } from 'react'

export interface BringToFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brought to the top of the pile: the middle tile is pressed back into the pile first (smaller, line weight held),
// then plucked up toward you, big, while the tiles behind it shrink far back into their corners, leaving a clear
// gap around it; it hangs there a beat, then is slapped down on top and the blow knocks the back tiles out into
// their corners before everything eases back.
const css = `
.la-bring-to-front__front { transform-box: view-box; transform-origin: 12px 12px; }
.la-bring-to-front__back-tl { transform-box: view-box; transform-origin: 2px 2px; }
.la-bring-to-front__back-br { transform-box: view-box; transform-origin: 22px 22px; }
.la-bring-to-front:hover .la-bring-to-front__front, .la-bring-to-front.la-on .la-bring-to-front__front { animation: la-bring-to-front-pluck 1s both; }
.la-bring-to-front:hover .la-bring-to-front__back-tl, .la-bring-to-front.la-on .la-bring-to-front__back-tl { animation: la-bring-to-front-knock-tl 1s both; }
.la-bring-to-front:hover .la-bring-to-front__back-br, .la-bring-to-front.la-on .la-bring-to-front__back-br { animation: la-bring-to-front-knock-br 1s both; }
@keyframes la-bring-to-front-pluck {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  14% { transform: scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 42% { transform: scale(1.2); stroke-width: 1.67px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-bring-to-front-knock-tl {
  0%, 14% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 42% { transform: scale(.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(-.9px, -.9px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-bring-to-front-knock-br {
  0%, 14% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 42% { transform: scale(.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(.9px, .9px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-bring-to-front .la-bring-to-front__front, .la-bring-to-front .la-bring-to-front__back-tl, .la-bring-to-front .la-bring-to-front__back-br { animation: none !important; } }
`

export function BringToFrontIcon({ size = 24, animate, className, ...props }: BringToFrontIconProps) {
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
      className={`la-bring-to-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bring-to-front__back-tl" d="M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
      <path className="la-bring-to-front__back-br" d="M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" />
      <rect className="la-bring-to-front__front" x="8" y="8" width="8" height="8" rx="2" />
    </svg>
  )
}

export default BringToFrontIcon
