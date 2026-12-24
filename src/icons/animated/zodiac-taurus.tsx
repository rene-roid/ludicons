import { type SVGProps, useId } from 'react'

export interface ZodiacTaurusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bull: the ring of the sign fills in as his head, with ears, two eyes and a big muzzle; he glares, lowers his
// horns and snorts two clouds of steam out of his nose.
const css = `
.la-zodiac-taurus .la-zodiac-taurus__fx-face { opacity: 0; transform-box: view-box; transform-origin: 12px 15px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-ears { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-zodiac-taurus .la-zodiac-taurus__eyes { transform-box: view-box; transform-origin: 12px 13.4px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-puff-l { opacity: 0; transform-box: view-box; transform-origin: 8.5px 19px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-puff-r { opacity: 0; transform-box: view-box; transform-origin: 15.5px 19px; }
.la-zodiac-taurus:hover .la-zodiac-taurus__bull, .la-zodiac-taurus.la-on .la-zodiac-taurus__bull { animation: la-zodiac-taurus-bull 1.2s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-face, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-face { animation: la-zodiac-taurus-face 1.2s both, la-zodiac-taurus-show-face 1.2s steps(1, end) both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-ears, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-ears { animation: la-zodiac-taurus-ears 1.2s both, la-zodiac-taurus-show-ears 1.2s steps(1, end) both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__eyes, .la-zodiac-taurus.la-on .la-zodiac-taurus__eyes { animation: la-zodiac-taurus-eyes 1.2s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-puff-l, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-puff-l { animation: la-zodiac-taurus-puff-l 1.2s both, la-zodiac-taurus-show-puff-l 1.2s steps(1, end) both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-puff-r, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-puff-r { animation: la-zodiac-taurus-puff-r 1.2s both, la-zodiac-taurus-show-puff-r 1.2s steps(1, end) both; }
@keyframes la-zodiac-taurus-bull {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 55% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.83%, 75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-zodiac-taurus-face {
  0%, 8.33% { transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: scale(.75); }
}
@keyframes la-zodiac-taurus-show-face {
  0% { opacity: 0; }
  8.33% { opacity: 1; }
  91.67% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-taurus-ears {
  0%, 10.83% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5%, 78.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: scale(.7); }
}
@keyframes la-zodiac-taurus-show-ears {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  87.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-taurus-eyes {
  0%, 30% { transform: none; }
  33.33%, 36.67% { transform: scaleY(.15); }
  40%, 100% { transform: none; }
}
@keyframes la-zodiac-taurus-puff-l {
  0%, 60.83% { transform: translate(1px, -.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 76.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: translate(-.6px, .4px) scale(.2); }
}
@keyframes la-zodiac-taurus-show-puff-l {
  0% { opacity: 0; }
  60.83% { opacity: 1; }
  87.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-taurus-puff-r {
  0%, 60.83% { transform: translate(-1px, -.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 76.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: translate(.6px, .4px) scale(.2); }
}
@keyframes la-zodiac-taurus-show-puff-r {
  0% { opacity: 0; }
  60.83% { opacity: 1; }
  87.5% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-taurus .la-zodiac-taurus__bull, .la-zodiac-taurus .la-zodiac-taurus__fx-face, .la-zodiac-taurus .la-zodiac-taurus__fx-ears, .la-zodiac-taurus .la-zodiac-taurus__eyes, .la-zodiac-taurus .la-zodiac-taurus__fx-puff-l, .la-zodiac-taurus .la-zodiac-taurus__fx-puff-r { animation: none !important; } }
`

export function ZodiacTaurusIcon({ size = 24, animate, className, ...props }: ZodiacTaurusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const faceId = `la-zodiac-taurus-face-${uid}`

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
      className={`la-zodiac-taurus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-zodiac-taurus__eyes" fill="black" stroke="none" d="M8.1 13.2a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0zM13.5 13.2a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z" />
          <path fill="black" fillRule="evenodd" stroke="none" d="M7.5 18.4a4.5 2.3 0 1 0 9 0a4.5 2.3 0 1 0 -9 0zM9 18.2a.9 1 0 1 0 1.8 0a.9 1 0 1 0 -1.8 0zM13.2 18.2a.9 1 0 1 0 1.8 0a.9 1 0 1 0 -1.8 0z" />
        </mask>
      </defs>
      <g className="la-zodiac-taurus__bull">
        <circle cx="12" cy="15" r="6" />
        <path d="M18 3A6 6 0 0 1 6 3" />
        <path className="la-zodiac-taurus__fx-ears" fill="currentColor" stroke="none" d="M7.4 11.4C5.4 8.8 3 8.4 1.2 9.2c.6 2.4 2.6 3.8 5.4 3.8zM16.6 11.4c2-2.6 4.4-3 6.2-2.2-.6 2.4-2.6 3.8-5.4 3.8z" />
        <g mask={`url(#${faceId})`}>
          <path className="la-zodiac-taurus__fx-face" fill="currentColor" stroke="none" d="M5 15a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z" />
        </g>
      </g>
      <path className="la-zodiac-taurus__fx-puff-l" fill="currentColor" stroke="none" d="M1.7 18.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0zM.6 20.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM2.9 21.2a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z" />
      <path className="la-zodiac-taurus__fx-puff-r" fill="currentColor" stroke="none" d="M19.1 18.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0zM20.6 20.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM18.1 21.2a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z" />
    </svg>
  )
}

export default ZodiacTaurusIcon
