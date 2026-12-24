import { type SVGProps } from 'react'

export interface ZodiacSagittariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The archer: the short stroke of the sign bends into a bow with its string drawn right back to the end of the
// arrow, aims, and lets fly out of the corner; then a new arrow is laid on.
const css = `
.la-zodiac-sagittarius { overflow: visible; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-bow { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-drawn { opacity: 0; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-loose { opacity: 0; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__arrow, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__arrow { animation: la-zodiac-sagittarius-arrow 1.2s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__cross, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__cross { animation: la-zodiac-sagittarius-hide-cross 1.2s steps(1, end) both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-bow, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-bow { animation: la-zodiac-sagittarius-bow 1.2s both, la-zodiac-sagittarius-show-bow 1.2s steps(1, end) both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-drawn, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-drawn { animation: la-zodiac-sagittarius-show-drawn 1.2s steps(1, end) both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-loose, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-loose { animation: la-zodiac-sagittarius-show-loose 1.2s steps(1, end) both; }
@keyframes la-zodiac-sagittarius-arrow {
  0%, 10.83% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5%, 39.17% { transform: translate(-1px, 1px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17% { transform: translate(17px, -17px); opacity: 1; animation-timing-function: steps(1, end); }
  49.25% { transform: translate(17px, -17px); opacity: 0; animation-timing-function: steps(1, end); }
  63.33% { transform: translate(-2px, 2px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.33%, 100% { transform: none; opacity: 1; }
}
@keyframes la-zodiac-sagittarius-hide-cross {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  86.67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-sagittarius-bow {
  0%, 9.17% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5%, 40% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: translate(1.4px, -1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 76.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: scale(.4); }
}
@keyframes la-zodiac-sagittarius-show-bow {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  86.67% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-sagittarius-show-drawn {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  40.83% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-sagittarius-show-loose {
  0% { opacity: 0; }
  40.83% { opacity: 1; }
  86.67% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-sagittarius .la-zodiac-sagittarius__arrow, .la-zodiac-sagittarius .la-zodiac-sagittarius__cross, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-bow, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-drawn, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-loose { animation: none !important; } }
`

export function ZodiacSagittariusIcon({ size = 24, animate, className, ...props }: ZodiacSagittariusIconProps) {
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
      className={`la-zodiac-sagittarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-sagittarius__arrow">
        <path d="M15 3h6v6" />
        <path d="M21 3 3 21" />
      </g>
      <path className="la-zodiac-sagittarius__cross" d="m9 9 6 6" />
      <g className="la-zodiac-sagittarius__fx-bow">
        <path className="la-zodiac-sagittarius__fx-bow-art" d="M2.6 8.7C6.5 7 10.6 7.6 13.5 10.5s3.5 7 1.8 10.9" />
        <path className="la-zodiac-sagittarius__fx-drawn" strokeWidth={1.3} d="M2.6 8.7 3.2 20.8 15.3 21.4" />
        <path className="la-zodiac-sagittarius__fx-loose" strokeWidth={1.3} d="M2.6 8.7 15.3 21.4" />
      </g>
    </svg>
  )
}

export default ZodiacSagittariusIcon
