import { useId, type SVGProps } from 'react'

export interface PlayingCardsFanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A flourish: the three cards are squared up into one, the back turns dark, and the hand sweeps open into a great fan of
// five diamonds, card after card; it is held up, snapped shut, and is three cards again.
const css = `
.la-playing-cards-fan { overflow: visible; }
.la-playing-cards-fan .la-playing-cards-fan__fx-hand, .la-playing-cards-fan .la-playing-cards-fan__fx-fan { opacity: 0; }
.la-playing-cards-fan .la-playing-cards-fan__fx-hand-l, .la-playing-cards-fan .la-playing-cards-fan__fx-hand-m, .la-playing-cards-fan .la-playing-cards-fan__fx-hand-r, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c0, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c1, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c2, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c3, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c4 { transform-box: view-box; transform-origin: 0px 0px; }
.la-playing-cards-fan:hover .la-playing-cards-fan__cards, .la-playing-cards-fan.la-on .la-playing-cards-fan__cards { animation: la-playing-cards-fan-cards 1.3s steps(1, end) both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-hand, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-hand { animation: la-playing-cards-fan-fx-hand 1.3s steps(1, end) both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-hand-l, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-hand-l { animation: la-playing-cards-fan-fx-hand-l 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-hand-m, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-hand-m { animation: la-playing-cards-fan-fx-hand-m 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-hand-r, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-hand-r { animation: la-playing-cards-fan-fx-hand-r 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan { animation: la-playing-cards-fan-fx-fan 1.3s steps(1, end) both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan-c0, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan-c0 { animation: la-playing-cards-fan-fx-fan-c0 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan-c1, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan-c1 { animation: la-playing-cards-fan-fx-fan-c1 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan-c2, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan-c2 { animation: la-playing-cards-fan-fx-fan-c2 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan-c3, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan-c3 { animation: la-playing-cards-fan-fx-fan-c3 1.3s both; }
.la-playing-cards-fan:hover .la-playing-cards-fan__fx-fan-c4, .la-playing-cards-fan.la-on .la-playing-cards-fan__fx-fan-c4 { animation: la-playing-cards-fan-fx-fan-c4 1.3s both; }
@keyframes la-playing-cards-fan-cards {
  0% { opacity: 1; }
  0.77% { opacity: 0; }
  96.15%, 100% { opacity: 1; }
}
@keyframes la-playing-cards-fan-fx-hand {
  0% { opacity: 0; }
  0.77% { opacity: 1; }
  13.08% { opacity: 0; }
  81.54% { opacity: 1; }
  96.15%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fan-fx-hand-l {
  0% { transform: translate(7.86px, 11.53px) rotate(-10.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: steps(1, end); }
  81.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.38%, 100% { transform: translate(7.86px, 11.53px) rotate(-10.5deg); }
}
@keyframes la-playing-cards-fan-fx-hand-m {
  0% { transform: translate(13px, 9px) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: steps(1, end); }
  81.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.38%, 100% { transform: translate(13px, 9px) rotate(0deg); }
}
@keyframes la-playing-cards-fan-fx-hand-r {
  0% { transform: translate(15.26px, 14.22px) rotate(23.3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: steps(1, end); }
  81.54% { transform: translate(12px, 9.5px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.38%, 100% { transform: translate(15.26px, 14.22px) rotate(23.3deg); }
}
@keyframes la-playing-cards-fan-fx-fan {
  0% { opacity: 0; }
  13.08% { opacity: 1; }
  81.54%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fan-fx-fan-c0 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(-54deg); animation-timing-function: steps(1, end); }
  69.23% { transform: rotate(-54deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-playing-cards-fan-fx-fan-c1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(-54deg); animation-timing-function: linear; }
  31.54% { transform: rotate(-27deg); animation-timing-function: steps(1, end); }
  69.23% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-playing-cards-fan-fx-fan-c2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(-54deg); animation-timing-function: linear; }
  37.69% { transform: rotate(0deg); animation-timing-function: steps(1, end); }
  69.23% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-playing-cards-fan-fx-fan-c3 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(-54deg); animation-timing-function: linear; }
  43.85% { transform: rotate(27deg); animation-timing-function: steps(1, end); }
  69.23% { transform: rotate(27deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-playing-cards-fan-fx-fan-c4 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(-54deg); animation-timing-function: linear; }
  50% { transform: rotate(54deg); animation-timing-function: steps(1, end); }
  69.23% { transform: rotate(54deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-playing-cards-fan .la-playing-cards-fan__cards, .la-playing-cards-fan .la-playing-cards-fan__fx-hand, .la-playing-cards-fan .la-playing-cards-fan__fx-hand-l, .la-playing-cards-fan .la-playing-cards-fan__fx-hand-m, .la-playing-cards-fan .la-playing-cards-fan__fx-hand-r, .la-playing-cards-fan .la-playing-cards-fan__fx-fan, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c0, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c1, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c2, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c3, .la-playing-cards-fan .la-playing-cards-fan__fx-fan-c4 { animation: none !important; } }
`

export function PlayingCardsFanIcon({ size = 24, animate, className, ...props }: PlayingCardsFanIconProps) {
  const id = `la-playing-cards-fan-${useId().replace(/\W/g, '')}`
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
      className={`la-playing-cards-fan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-overm`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-playing-cards-fan__fx-hand-m"><rect x="-5" y="-7" width="10" height="14" rx="2" fill="#000" stroke="none" /></g>
        </mask>
        <mask id={`${id}-overr`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-playing-cards-fan__fx-hand-r"><rect x="-5" y="-7" width="10" height="14" rx="2" fill="#000" stroke="none" /></g>
        </mask>
        <mask id={`${id}-k1`} maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60">
          <path fill="#fff" stroke="none" d="M-30-30h60v60h-60z" />
          <path className="la-playing-cards-fan__fx-fan-c1" fill="#000" stroke="#000" strokeWidth={2.6} d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9z" />
        </mask>
        <mask id={`${id}-k2`} maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60">
          <path fill="#fff" stroke="none" d="M-30-30h60v60h-60z" />
          <path className="la-playing-cards-fan__fx-fan-c2" fill="#000" stroke="#000" strokeWidth={2.6} d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9z" />
        </mask>
        <mask id={`${id}-k3`} maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60">
          <path fill="#fff" stroke="none" d="M-30-30h60v60h-60z" />
          <path className="la-playing-cards-fan__fx-fan-c3" fill="#000" stroke="#000" strokeWidth={2.6} d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9z" />
        </mask>
        <mask id={`${id}-k4`} maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60">
          <path fill="#fff" stroke="none" d="M-30-30h60v60h-60z" />
          <path className="la-playing-cards-fan__fx-fan-c4" fill="#000" stroke="#000" strokeWidth={2.6} d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9z" />
        </mask>
      </defs>
      <g className="la-playing-cards-fan__cards">
        <path d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" />
        <path d="M18 7.777V4a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v10a2 2 0 0 0 1.137 1.805" />
        <path d="m8 4.389-4.364.809a2 2 0 0 0-1.602 2.33l1.822 9.833a2 2 0 0 0 2.331 1.602l2.542-.47" />
      </g>
      <g className="la-playing-cards-fan__fx-hand">
        <g mask={`url(#${id}-overr)`}>
          <g mask={`url(#${id}-overm)`}><g className="la-playing-cards-fan__fx-hand-l"><rect className="la-playing-cards-fan__fx-hand-l-art" x="-5" y="-7" width="10" height="14" rx="2" /></g></g>
          <g className="la-playing-cards-fan__fx-hand-m"><rect className="la-playing-cards-fan__fx-hand-m-art" x="-5" y="-7" width="10" height="14" rx="2" /></g>
        </g>
        <g className="la-playing-cards-fan__fx-hand-r"><rect className="la-playing-cards-fan__fx-hand-r-art" x="-5" y="-7" width="10" height="14" rx="2" /></g>
      </g>
      <g className="la-playing-cards-fan__fx-fan" fill="currentColor" stroke="none" fillRule="evenodd">
        <g transform="translate(12 22)">
      <g mask={`url(#${id}-k4)`}>
      <g mask={`url(#${id}-k3)`}>
      <g mask={`url(#${id}-k2)`}>
      <g mask={`url(#${id}-k1)`}>
      <path className="la-playing-cards-fan__fx-fan-c0" d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9zM0-15.8 2.2-12.5 0-9.2-2.2-12.5z" />
      </g>
      <path className="la-playing-cards-fan__fx-fan-c1" d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9zM0-15.8 2.2-12.5 0-9.2-2.2-12.5z" />
      </g>
      <path className="la-playing-cards-fan__fx-fan-c2" d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9zM0-15.8 2.2-12.5 0-9.2-2.2-12.5z" />
      </g>
      <path className="la-playing-cards-fan__fx-fan-c3" d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9zM0-15.8 2.2-12.5 0-9.2-2.2-12.5z" />
      </g>
      <path className="la-playing-cards-fan__fx-fan-c4" d="M-3-18.9h6a1.8 1.8 0 0 1 1.8 1.8v9.2a1.8 1.8 0 0 1-1.8 1.8h-6a1.8 1.8 0 0 1-1.8-1.8v-9.2A1.8 1.8 0 0 1-3-18.9zM0-15.8 2.2-12.5 0-9.2-2.2-12.5z" />
        </g>
      </g>
    </svg>
  )
}

export default PlayingCardsFanIcon
