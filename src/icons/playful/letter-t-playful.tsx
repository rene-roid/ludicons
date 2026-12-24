import { type SVGProps, useId } from 'react'

export interface LetterTPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// T is for T-shirt: the T fills out into one, the bar into sleeves and the stem into the body, a white heart is
// printed on the chest with a thump, and it slims down to a T again.
const css = `
.la-letter-t-playful .la-letter-t-playful__fx-shirt { opacity: 0; }
.la-letter-t-playful .la-letter-t-playful__fx-heart { transform-box: view-box; transform-origin: 12px 14px; }
.la-letter-t-playful .la-letter-t-playful__fx-heart { opacity: 0; }
.la-letter-t-playful:hover .la-letter-t-playful__letter, .la-letter-t-playful.la-on .la-letter-t-playful__letter { animation: la-letter-t-playful-letter 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt { animation: la-letter-t-playful-shirt 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-heart, .la-letter-t-playful.la-on .la-letter-t-playful__fx-heart { animation: la-letter-t-playful-print 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__dip, .la-letter-t-playful.la-on .la-letter-t-playful__dip { animation: la-letter-t-playful-press 1.25s both; }
@keyframes la-letter-t-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 1; }
}
@keyframes la-letter-t-playful-shirt {
  0% { opacity: 0; d: path("M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z"); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; d: path("M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.6% { opacity: 1; d: path("M8.6 3.5Q12 6.8 15.4 3.5L20.2 5.5L21.7 10.2L18.2 11.2L17.6 9.8L17.6 20.5L6.4 20.5L6.4 9.8L5.8 11.2L2.3 10.2L3.8 5.5Z"); animation-timing-function: linear; }
  76.8% { opacity: 1; d: path("M8.6 3.5Q12 6.8 15.4 3.5L20.2 5.5L21.7 10.2L18.2 11.2L17.6 9.8L17.6 20.5L6.4 20.5L6.4 9.8L5.8 11.2L2.3 10.2L3.8 5.5Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.52% { opacity: 1; d: path("M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z"); animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 0; d: path("M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z"); }
}
@keyframes la-letter-t-playful-print {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  69.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-letter-t-playful-press {
  0% { transform: none; animation-timing-function: linear; }
  30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-t-playful .la-letter-t-playful__letter, .la-letter-t-playful .la-letter-t-playful__fx-shirt, .la-letter-t-playful .la-letter-t-playful__fx-heart, .la-letter-t-playful .la-letter-t-playful__dip { animation: none !important; } }
`

export function LetterTPlayfulIcon({ size = 24, animate, className, ...props }: LetterTPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-letter-t-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-t-playful-print-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-letter-t-playful__fx-heart" fill="#000" stroke="none" d="M12 18.3C9.2 16.2 8 14.9 8 13.2a2.1 2.1 0 0 1 4-1.1 2.1 2.1 0 0 1 4 1.1c0 1.7-1.2 3-4 5.1z" />
        </mask>
      </defs>
      <g className="la-letter-t-playful__letter">
        <path d="M12 20V4" />
        <path d="M5 4h14" />
      </g>
      <g className="la-letter-t-playful__dip">
        <g mask={`url(#la-letter-t-playful-print-${uid})`}>
          <path className="la-letter-t-playful__fx-shirt" fill="currentColor" d="M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterTPlayfulIcon
