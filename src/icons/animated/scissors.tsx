import { useId, type SVGProps } from 'react'

export interface ScissorsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snip, snip: the scissors bite once at the air, open wide for the sheet of paper that is fed in between the blades,
// and shut on it, cutting it into two halves that fall away above and below.
const css = `
.la-scissors .la-scissors__fx-up, .la-scissors .la-scissors__fx-sheet, .la-scissors .la-scissors__fx-top, .la-scissors .la-scissors__fx-bottom { opacity: 0; }
.la-scissors .la-scissors__fx-ink { opacity: 0; }
.la-scissors:hover .la-scissors__fx-ink, .la-scissors.la-on .la-scissors__fx-ink { opacity: 1; }
.la-scissors :is(.la-scissors__blade-up, .la-scissors__blade-down, .la-scissors__hand-up, .la-scissors__hand-down, .la-scissors__halo-up, .la-scissors__halo-down) { transform-box: view-box; transform-origin: 12px 12px; }
.la-scissors .la-scissors__fx-sheet { transform-box: fill-box; transform-origin: 100% 50%; }
.la-scissors .la-scissors__fx-top, .la-scissors .la-scissors__fx-bottom { transform-box: fill-box; transform-origin: center; }
.la-scissors:hover .la-scissors__blade-up, .la-scissors.la-on .la-scissors__blade-up { animation: la-scissors-blade-up 1.2s both; }
.la-scissors:hover .la-scissors__blade-down, .la-scissors.la-on .la-scissors__blade-down { animation: la-scissors-blade-down 1.2s both; }
.la-scissors:hover .la-scissors__hand-up, .la-scissors.la-on .la-scissors__hand-up { animation: la-scissors-hand-up 1.2s both; }
.la-scissors:hover .la-scissors__hand-down, .la-scissors.la-on .la-scissors__hand-down { animation: la-scissors-hand-down 1.2s both; }
.la-scissors:hover .la-scissors__whole, .la-scissors.la-on .la-scissors__whole { animation: la-scissors-whole 1.2s both; }
.la-scissors:hover .la-scissors__fx-up, .la-scissors.la-on .la-scissors__fx-up { animation: la-scissors-fx-up 1.2s both; }
.la-scissors:hover .la-scissors__halo-up, .la-scissors.la-on .la-scissors__halo-up { animation: la-scissors-blade-up 1.2s both; }
.la-scissors:hover .la-scissors__halo-down, .la-scissors.la-on .la-scissors__halo-down { animation: la-scissors-blade-down 1.2s both; }
.la-scissors:hover .la-scissors__fx-sheet, .la-scissors.la-on .la-scissors__fx-sheet { animation: la-scissors-fx-sheet 1.2s both; }
.la-scissors:hover .la-scissors__fx-top, .la-scissors.la-on .la-scissors__fx-top { animation: la-scissors-fx-top 1.2s both; }
.la-scissors:hover .la-scissors__fx-bottom, .la-scissors.la-on .la-scissors__fx-bottom { animation: la-scissors-fx-bottom 1.2s both; }
@keyframes la-scissors-blade-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  8% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 20% { transform: rotate(44deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 42% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 66% { transform: rotate(44deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-scissors-blade-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  8% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 20% { transform: rotate(-44deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 42% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 66% { transform: rotate(-44deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-scissors-hand-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  8% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 20% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 42% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 64% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-scissors-hand-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 20% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 42% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 64% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-scissors-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 1; }
}
@keyframes la-scissors-fx-up {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; }
}
@keyframes la-scissors-fx-sheet {
  0% { opacity: 0; transform: scale(.05, 1); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: scale(.05, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scissors-fx-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: translate(0, -3.4px) rotate(-18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { opacity: 1; transform: translate(1.5px, -5.5px) rotate(-70deg) scale(.25); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scissors-fx-bottom {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: translate(0, 3.4px) rotate(18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { opacity: 1; transform: translate(1.5px, 5.5px) rotate(70deg) scale(.25); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scissors .la-scissors__blade-up, .la-scissors .la-scissors__blade-down, .la-scissors .la-scissors__hand-up, .la-scissors .la-scissors__hand-down, .la-scissors .la-scissors__whole, .la-scissors .la-scissors__fx-up, .la-scissors .la-scissors__halo-up, .la-scissors .la-scissors__halo-down, .la-scissors .la-scissors__fx-sheet, .la-scissors .la-scissors__fx-top, .la-scissors .la-scissors__fx-bottom { animation: none !important; } }
`

export function ScissorsIcon({ size = 24, animate, className, ...props }: ScissorsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-scissors-halo-${uid}`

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
      className={`la-scissors${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-scissors__halo-up" d="M20 4 12 12" stroke="black" strokeWidth={4.5} />
          <path className="la-scissors__halo-down" d="m12 12 8 8" stroke="black" strokeWidth={4.5} />
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <rect className="la-scissors__fx-sheet" x="16.5" y="7.5" width="6.5" height="9" rx=".8" fill="currentColor" stroke="none" />
      </g>
      <rect className="la-scissors__fx-top" x="16.5" y="7.5" width="6.5" height="4.2" rx=".6" fill="currentColor" stroke="none" />
      <rect className="la-scissors__fx-bottom" x="16.5" y="12.3" width="6.5" height="4.2" rx=".6" fill="currentColor" stroke="none" />
      <g className="la-scissors__hand-down">
        <circle cx="6" cy="6" r="3" />
        <path d="M8.12 8.12 12 12" />
      </g>
      <path className="la-scissors__blade-down" d="M14.8 14.8 20 20" />
      <circle className="la-scissors__hand-up" cx="6" cy="18" r="3" />
      <path className="la-scissors__whole" d="M20 4 8.12 15.88" />
      {/* the long blade, split at the screw so the blades can close further than the handles */}
      <g className="la-scissors__fx-up">
        <path className="la-scissors__blade-up la-scissors__fx-ink" d="M20 4 12 12" />
        <path className="la-scissors__hand-up la-scissors__fx-ink" d="M12 12 8.12 15.88" />
      </g>
    </svg>
  )
}

export default ScissorsIcon
