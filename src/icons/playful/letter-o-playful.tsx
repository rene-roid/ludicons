import { type SVGProps, useId } from 'react'

export interface LetterOPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// O is for owl: the O goes dark, two feathery ears prick up and two enormous eyes open; it looks left, looks right,
// blinks slowly, and closes them for the night.
const css = `
.la-letter-o-playful .la-letter-o-playful__fx-ink { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-o-playful .la-letter-o-playful__fx-ink { opacity: 0; }
.la-letter-o-playful .la-letter-o-playful__fx-ear-a { transform-box: view-box; transform-origin: 6.6px 8px; }
.la-letter-o-playful .la-letter-o-playful__fx-ear-a { opacity: 0; }
.la-letter-o-playful .la-letter-o-playful__fx-ear-b { transform-box: view-box; transform-origin: 17.4px 8px; }
.la-letter-o-playful .la-letter-o-playful__fx-ear-b { opacity: 0; }
.la-letter-o-playful .la-letter-o-playful__lid { transform-box: view-box; transform-origin: 12px 11.5px; }
.la-letter-o-playful .la-letter-o-playful__fx-beak { opacity: 0; }
.la-letter-o-playful:hover .la-letter-o-playful__fx-ink, .la-letter-o-playful.la-on .la-letter-o-playful__fx-ink { animation: la-letter-o-playful-ink 1.25s both; }
.la-letter-o-playful:hover .la-letter-o-playful__fx-ear-a, .la-letter-o-playful.la-on .la-letter-o-playful__fx-ear-a { animation: la-letter-o-playful-ears 1.25s both; }
.la-letter-o-playful:hover .la-letter-o-playful__fx-ear-b, .la-letter-o-playful.la-on .la-letter-o-playful__fx-ear-b { animation: la-letter-o-playful-ears 1.25s both; }
.la-letter-o-playful:hover .la-letter-o-playful__lid, .la-letter-o-playful.la-on .la-letter-o-playful__lid { animation: la-letter-o-playful-blink 1.25s both; }
.la-letter-o-playful:hover .la-letter-o-playful__pupils, .la-letter-o-playful.la-on .la-letter-o-playful__pupils { animation: la-letter-o-playful-look 1.25s both; }
.la-letter-o-playful:hover .la-letter-o-playful__fx-beak, .la-letter-o-playful.la-on .la-letter-o-playful__fx-beak { animation: la-letter-o-playful-beak-show 1.25s both; }
@keyframes la-letter-o-playful-ink {
  0% { opacity: 0; transform: scale(0.1); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: scale(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.4% { opacity: 1; transform: scale(0.7); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.2% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96% { opacity: 1; transform: scale(0.1); animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; transform: scale(0.1); }
}
@keyframes la-letter-o-playful-ears {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.6% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  89.68%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-letter-o-playful-ears {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.6% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  89.68%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-letter-o-playful-blink {
  0% { transform: scaleY(0); animation-timing-function: linear; }
  16% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.6% { transform: scaleY(1); animation-timing-function: linear; }
  64% { transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.8% { transform: scaleY(0.12); animation-timing-function: linear; }
  72.8% { transform: scaleY(0.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.4% { transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  96.8%, 100% { transform: none; }
}
@keyframes la-letter-o-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  28% { transform: translate(-1.4px, 0px); animation-timing-function: linear; }
  40% { transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.2% { transform: translate(1.4px, 0px); animation-timing-function: linear; }
  58.4% { transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-letter-o-playful-beak-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-o-playful .la-letter-o-playful__fx-ink, .la-letter-o-playful .la-letter-o-playful__fx-ear-a, .la-letter-o-playful .la-letter-o-playful__fx-ear-b, .la-letter-o-playful .la-letter-o-playful__lid, .la-letter-o-playful .la-letter-o-playful__pupils, .la-letter-o-playful .la-letter-o-playful__fx-beak { animation: none !important; } }
`

export function LetterOPlayfulIcon({ size = 24, animate, className, ...props }: LetterOPlayfulIconProps) {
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
      className={`la-letter-o-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-o-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-letter-o-playful__lid" stroke="none">
            <g fill="#000">
              <circle cx="8.3" cy="11.5" r="3.3" />
              <circle cx="15.7" cy="11.5" r="3.3" />
            </g>
            <g className="la-letter-o-playful__pupils" fill="#fff">
              <circle cx="8.3" cy="11.5" r="1.5" />
              <circle cx="15.7" cy="11.5" r="1.5" />
            </g>
          </g>
          <path className="la-letter-o-playful__fx-beak" fill="#000" stroke="none" d="M10.7 14.8h2.6L12 17.6z" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="8" />
      <path className="la-letter-o-playful__fx-ear-a" fill="currentColor" stroke="none" d="M3.6 9.6 3.9 2.3c0-.5.4-.7.8-.4L10.5 5.2z" />
      <path className="la-letter-o-playful__fx-ear-b" fill="currentColor" stroke="none" d="M20.4 9.6 20.1 2.3c0-.5-.4-.7-.8-.4L13.5 5.2z" />
      <g mask={`url(#la-letter-o-playful-face-${uid})`}>
        <circle className="la-letter-o-playful__fx-ink" cx="12" cy="12" r="8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterOPlayfulIcon
