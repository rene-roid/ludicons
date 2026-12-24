import { type SVGProps } from 'react'

export interface ZodiacScorpioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scorpion: the sign turns into the animal itself, its tail arched over its back; it cocks the stinger,
// strikes over its own head and leaves a drop of venom.
const css = `
.la-zodiac-scorpio .la-zodiac-scorpio__glyph { transform-box: view-box; transform-origin: 12px 14px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-scorpion { opacity: 0; transform-box: view-box; transform-origin: 12px 18px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-scorpion-tail { transform-box: view-box; transform-origin: 16.5px 16px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-drop { opacity: 0; transform-box: view-box; transform-origin: 3px 5.4px; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__glyph, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__glyph { animation: la-zodiac-scorpio-glyph 1.2s both, la-zodiac-scorpio-hide-glyph 1.2s steps(1, end) both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-scorpion, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-scorpion { animation: la-zodiac-scorpio-scorpion 1.2s both, la-zodiac-scorpio-show-scorpion 1.2s steps(1, end) both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-scorpion-tail, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-scorpion-tail { animation: la-zodiac-scorpio-scorpion-tail 1.2s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-drop, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-drop { animation: la-zodiac-scorpio-drop 1.2s both, la-zodiac-scorpio-show-drop 1.2s steps(1, end) both; }
@keyframes la-zodiac-scorpio-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17%, 90% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-zodiac-scorpio-hide-glyph {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-scorpio-scorpion {
  0%, 9.17% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: none; }
  80.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scale(.6); }
}
@keyframes la-zodiac-scorpio-show-scorpion {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-scorpio-scorpion-tail {
  0%, 21.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67%, 43.33% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 61.67% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5%, 100% { transform: none; }
}
@keyframes la-zodiac-scorpio-drop {
  0%, 50% { transform: translate(3px, 3px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.67%, 100% { transform: scale(.3); }
}
@keyframes la-zodiac-scorpio-show-drop {
  0% { opacity: 0; }
  50% { opacity: 1; }
  71.67% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-scorpio .la-zodiac-scorpio__glyph, .la-zodiac-scorpio .la-zodiac-scorpio__fx-scorpion, .la-zodiac-scorpio .la-zodiac-scorpio__fx-scorpion-tail, .la-zodiac-scorpio .la-zodiac-scorpio__fx-drop { animation: none !important; } }
`

export function ZodiacScorpioIcon({ size = 24, animate, className, ...props }: ZodiacScorpioIconProps) {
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
      className={`la-zodiac-scorpio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-scorpio__glyph">
        <path d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3" />
        <path d="m22 19-3 3" />
        <path d="M5 19V5.5a1 1 0 0 1 5 0" />
        <path d="M5 5.5A2.5 2.5 0 0 0 2.5 3" />
      </g>
      <g className="la-zodiac-scorpio__fx-scorpion">
        <path className="la-zodiac-scorpio__fx-scorpion-art" fill="currentColor" stroke="none" d="M5.7 16.6a5.8 3 0 1 0 11.6 0a5.8 3 0 1 0 -11.6 0z" />
        <path className="la-zodiac-scorpio__fx-scorpion-art" strokeWidth={1.7} d="M8.6 18.8 7.2 22M12 19.2l-.4 2.8M15.2 18.6l1.4 3.4" />
        <path className="la-zodiac-scorpio__fx-scorpion-art" d="M6.6 16.2 4.4 14.6" />
        <path className="la-zodiac-scorpio__fx-scorpion-art" fill="currentColor" stroke="none" d="M5.3 15.7C2.6 16.2.8 14.6 1 11.8l2.4 1.6.4-2.8c2.4 1 3 3.4 1.5 5.1z" />
        <g className="la-zodiac-scorpio__fx-scorpion-tail">
          <path className="la-zodiac-scorpio__fx-scorpion-tail-art" strokeWidth={3} d="M16.2 16c4.4-.6 6-4 5-7.6-.9-3.2-3.7-4.7-6.7-4.2" />
          <path className="la-zodiac-scorpio__fx-scorpion-tail-art" fill="currentColor" stroke="none" d="M15.6 1.6C12.4 1.4 9.6 3.2 8.6 7.2c2.2-1.2 4.2-1.3 6.6-.6z" />
        </g>
      </g>
      <path className="la-zodiac-scorpio__fx-drop" fill="currentColor" stroke="none" d="M3.6 2.6c1.3 1.7 1.9 2.5 1.9 3.4a1.9 1.9 0 0 1-3.8 0c0-.9.6-1.7 1.9-3.4z" />
    </svg>
  )
}

export default ZodiacScorpioIcon
