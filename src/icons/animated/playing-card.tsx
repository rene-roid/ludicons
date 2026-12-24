import { useId, type SVGProps } from 'react'

export interface PlayingCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The king of diamonds: the diamond turns solid and floats up to be the jewel, and a bearded king comes up underneath with
// the crown to set it in; he winks, ducks out of the picture again, and the diamond drops back into its place.
const css = `
.la-playing-card .la-playing-card__fx-ink, .la-playing-card .la-playing-card__fx-king, .la-playing-card .la-playing-card__fx-king-wink { opacity: 0; }
.la-playing-card .la-playing-card__pip, .la-playing-card .la-playing-card__fx-ink-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-playing-card:hover .la-playing-card__pip, .la-playing-card.la-on .la-playing-card__pip, .la-playing-card:hover .la-playing-card__fx-ink-in, .la-playing-card.la-on .la-playing-card__fx-ink-in { animation: la-playing-card-pip 1.25s both; }
.la-playing-card:hover .la-playing-card__fx-ink, .la-playing-card.la-on .la-playing-card__fx-ink { animation: la-playing-card-fx-ink 1.25s steps(1, end) both; }
.la-playing-card:hover .la-playing-card__fx-king, .la-playing-card.la-on .la-playing-card__fx-king { animation: la-playing-card-fx-king 1.25s steps(1, end) both; }
.la-playing-card:hover .la-playing-card__fx-king-in, .la-playing-card.la-on .la-playing-card__fx-king-in { animation: la-playing-card-fx-king-in 1.25s both; }
.la-playing-card:hover .la-playing-card__fx-king-eye, .la-playing-card.la-on .la-playing-card__fx-king-eye { animation: la-playing-card-fx-king-eye 1.25s steps(1, end) both; }
.la-playing-card:hover .la-playing-card__fx-king-wink, .la-playing-card.la-on .la-playing-card__fx-king-wink { animation: la-playing-card-fx-king-wink 1.25s steps(1, end) both; }
.la-playing-card:hover .la-playing-card__fx-king-beard, .la-playing-card.la-on .la-playing-card__fx-king-beard { animation: la-playing-card-fx-king-beard 1.25s both; }
@keyframes la-playing-card-pip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { transform: translateY(-6.4px) scale(.5); animation-timing-function: steps(1, end); }
  80.8% { transform: translateY(-6.4px) scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2%, 100% { transform: none; }
}
@keyframes la-playing-card-fx-ink {
  0% { opacity: 0; }
  4.8% { opacity: 1; }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-playing-card-fx-king {
  0% { opacity: 0; }
  7.2% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-playing-card-fx-king-in {
  0% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  7.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { transform: none; animation-timing-function: steps(1, end); }
  70.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: translateY(15px); }
}
@keyframes la-playing-card-fx-king-eye {
  0% { opacity: 1; }
  41.6% { opacity: 0; }
  59.2%, 100% { opacity: 1; }
}
@keyframes la-playing-card-fx-king-wink {
  0% { opacity: 0; }
  41.6% { opacity: 1; }
  59.2%, 100% { opacity: 0; }
}
@keyframes la-playing-card-fx-king-beard {
  0% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { transform: translateY(-.7px); animation-timing-function: steps(1, end); }
  59.2% { transform: translateY(-.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-playing-card .la-playing-card__pip, .la-playing-card .la-playing-card__fx-ink-in, .la-playing-card .la-playing-card__fx-ink, .la-playing-card .la-playing-card__fx-king, .la-playing-card .la-playing-card__fx-king-in, .la-playing-card .la-playing-card__fx-king-eye, .la-playing-card .la-playing-card__fx-king-wink, .la-playing-card .la-playing-card__fx-king-beard { animation: none !important; } }
`

export function PlayingCardIcon({ size = 24, animate, className, ...props }: PlayingCardIconProps) {
  const id = `la-playing-card-${useId().replace(/\W/g, '')}`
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
      className={`la-playing-card${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-card`}><path d="M6 3h12v18H6z" /></clipPath>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.1} d="M10.6 16.6q1.4.9 2.8 0" />
        </mask>
      </defs>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path className="la-playing-card__pip" d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
      <g className="la-playing-card__fx-ink"><path className="la-playing-card__fx-ink-in" fill="currentColor" d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" /></g>
      <g className="la-playing-card__fx-king" clipPath={`url(#${id}-card)`}>
        <g className="la-playing-card__fx-king-in" fill="currentColor" stroke="none">
          <path className="la-playing-card__fx-king-in-art" d="M7.6 7.4 10 9.3 12 8.6l2 .7 2.4-1.9v3.7H7.6z" />
          <circle className="la-playing-card__fx-king-in-art" cx="10" cy="13" r=".95" />
          <circle className="la-playing-card__fx-king-eye" cx="14" cy="13" r=".95" />
          <path className="la-playing-card__fx-king-wink" fill="none" stroke="currentColor" strokeWidth={1.2} d="M13 13.2h2" />
          <path className="la-playing-card__fx-king-beard" mask={`url(#${id}-mouth)`} d="M7.4 12.4c.9 1.4 1 2.6 2.4 2.6.9 0 1.5-.5 2.2-.5s1.3.5 2.2.5c1.4 0 1.5-1.2 2.4-2.6.8 4.3-1.4 7.4-4.6 7.4s-5.4-3.1-4.6-7.4z" />
        </g>
      </g>
    </svg>
  )
}

export default PlayingCardIcon
