import { useId, type SVGProps } from 'react'

export interface RibbonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What the ribbon stands for: it turns to solid silk, the top of its loop is pressed down and the band opens out into a heart, which
// beats twice, and then it folds itself back into the ribbon.
const css = `
.la-ribbon .la-ribbon__fx-silk { opacity: 0; transform-box: view-box; transform-origin: 12px 13px; }
.la-ribbon:hover .la-ribbon__line, .la-ribbon.la-on .la-ribbon__line { animation: la-ribbon-line 1.25s steps(1, end) both; }
.la-ribbon:hover .la-ribbon__fx-silk, .la-ribbon.la-on .la-ribbon__fx-silk { animation: la-ribbon-on 1.25s steps(1, end) both, la-ribbon-beat 1.25s both; }
.la-ribbon:hover .la-ribbon__fx-silk-front, .la-ribbon.la-on .la-ribbon__fx-silk-front { animation: la-ribbon-flood 1.25s both, la-ribbon-front 1.25s both; }
.la-ribbon:hover .la-ribbon__fx-silk-back, .la-ribbon.la-on .la-ribbon__fx-silk-back { animation: la-ribbon-flood 1.25s both, la-ribbon-back 1.25s both; }
.la-ribbon:hover .la-ribbon__fx-silk-gap, .la-ribbon.la-on .la-ribbon__fx-silk-gap { animation: la-ribbon-gap 1.25s both; }
@keyframes la-ribbon-line {
  0% { opacity: 1; }
  8.8% { opacity: 0; }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-ribbon-on {
  0% { opacity: 0; }
  3.2% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes la-ribbon-beat {
  0%, 35.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.8% { transform: scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.6% { transform: scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-ribbon-flood {
  0%, 3.2% { stroke-width: 1; animation-timing-function: ease-out; }
  8.8% { stroke-width: 5.2; animation-timing-function: steps(1, end); }
  8.88%, 90.4% { stroke-width: 5.2; animation-timing-function: ease-in; }
  96%, 100% { stroke-width: 1; }
}
@keyframes la-ribbon-front {
  0%, 10.4% { d: path("M7.2 20.6C10.4 16.4 15.9 12 15.9 7C15.9 4.4 14.2 3.3 12 3.3C9.8 3.3 8.1 4.4 8.1 7"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 70.4% { d: path("M7.9 21.3C12 17.4 19.8 14.4 19.8 8.8C19.8 2.8 13.4 2.6 12 7.6C10.6 2.6 4.2 2.8 4.2 8.8"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88.8%, 100% { d: path("M7.2 20.6C10.4 16.4 15.9 12 15.9 7C15.9 4.4 14.2 3.3 12 3.3C9.8 3.3 8.1 4.4 8.1 7"); }
}
@keyframes la-ribbon-back {
  0%, 10.4% { d: path("M8.1 6L8.1 7C8.1 12 13.6 16.4 16.8 20.6"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 70.4% { d: path("M4.2 7.8L4.2 8.8C4.2 14.4 12 17.4 16.1 21.3"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88.8%, 100% { d: path("M8.1 6L8.1 7C8.1 12 13.6 16.4 16.8 20.6"); }
}
@keyframes la-ribbon-gap {
  0%, 10.4% { d: path("M7.2 20.6C10.4 16.4 15.9 12 15.9 7"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 70.4% { d: path("M7.9 21.3C12 17.4 19.8 14.4 19.8 8.8"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88.8%, 100% { d: path("M7.2 20.6C10.4 16.4 15.9 12 15.9 7"); }
}
@media (prefers-reduced-motion: reduce) { .la-ribbon .la-ribbon__line, .la-ribbon .la-ribbon__fx-silk, .la-ribbon .la-ribbon__fx-silk-front, .la-ribbon .la-ribbon__fx-silk-back, .la-ribbon .la-ribbon__fx-silk-gap { animation: none !important; } }
`

export function RibbonIcon({ size = 24, animate, className, ...props }: RibbonIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-ribbon-gap-${uid}`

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
      className={`la-ribbon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-ribbon__fx-silk-gap" stroke="#000" strokeWidth={7} strokeLinecap="butt" d="M7.2 20.6C10.4 16.4 15.9 12 15.9 7" />
        </mask>
      </defs>
      <g className="la-ribbon__line">
        <path d="M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22" />
        <path d="m12 18 2.57-3.5" />
        <path d="M6.243 9.016a7 7 0 0 1 11.507-.009" />
        <path d="M9.35 14.53 12 11.22" />
        <path d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z" />
      </g>
      <g className="la-ribbon__fx-silk" strokeLinecap="butt">
        <g mask={`url(#${gapId})`}>
          <path className="la-ribbon__fx-silk-back" strokeWidth={5.2} d="M8.1 6L8.1 7C8.1 12 13.6 16.4 16.8 20.6" />
        </g>
        <path className="la-ribbon__fx-silk-front" strokeWidth={5.2} d="M7.2 20.6C10.4 16.4 15.9 12 15.9 7C15.9 4.4 14.2 3.3 12 3.3C9.8 3.3 8.1 4.4 8.1 7" />
      </g>
    </svg>
  )
}

export default RibbonIcon
