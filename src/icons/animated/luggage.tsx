import { type SVGProps, useId } from 'react'

export interface LuggageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Seen the world: the suitcase is painted solid black and with every trip another sticker is slapped onto it, a
// heart, a star and a round one; then the paint runs off and it is ready for the next holiday.
const css = `
.la-luggage .la-luggage__st1 { transform-box: fill-box; transform-origin: center; }
.la-luggage .la-luggage__st2 { transform-box: fill-box; transform-origin: center; }
.la-luggage .la-luggage__st3 { transform-box: fill-box; transform-origin: center; }
.la-luggage .la-luggage__fx-handle, .la-luggage .la-luggage__fx-paint { opacity: 0; }
.la-luggage:hover .la-luggage__bag, .la-luggage.la-on .la-luggage__bag { animation: la-luggage-bag 1.45s both; }
.la-luggage:hover .la-luggage__paint, .la-luggage.la-on .la-luggage__paint { animation: la-luggage-paint 1.45s both; }
.la-luggage:hover .la-luggage__fx-paint, .la-luggage.la-on .la-luggage__fx-paint { animation: la-luggage-show-paint 1.45s both; }
.la-luggage:hover .la-luggage__straps, .la-luggage.la-on .la-luggage__straps { animation: la-luggage-straps 1.45s both; }
.la-luggage:hover .la-luggage__fx-handle, .la-luggage.la-on .la-luggage__fx-handle { animation: la-luggage-show-handle 1.45s both; }
.la-luggage:hover .la-luggage__st1, .la-luggage.la-on .la-luggage__st1 { animation: la-luggage-st1 1.45s both; }
.la-luggage:hover .la-luggage__st2, .la-luggage.la-on .la-luggage__st2 { animation: la-luggage-st2 1.45s both; }
.la-luggage:hover .la-luggage__st3, .la-luggage.la-on .la-luggage__st3 { animation: la-luggage-st3 1.45s both; }
@keyframes la-luggage-bag {
  0% { transform: none; animation-timing-function: linear; }
  26.207% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.621% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.172% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.621% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.034% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.586% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.034% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.448% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-luggage-paint {
  0% { transform: translateY(-16px); animation-timing-function: linear; }
  2.069% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.172% { transform: none; animation-timing-function: linear; }
  73.103% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.586% { transform: translateY(16px); animation-timing-function: steps(1, end); }
  90.345%, 100% { transform: none; }
}
@keyframes la-luggage-show-paint {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.069% { opacity: 1; animation-timing-function: steps(1, end); }
  87.586%, 100% { opacity: 0; }
}
@keyframes la-luggage-straps {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.483% { opacity: 0; animation-timing-function: steps(1, end); }
  79.31%, 100% { opacity: 1; }
}
@keyframes la-luggage-show-handle {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.483% { opacity: 1; animation-timing-function: steps(1, end); }
  79.31%, 100% { opacity: 0; }
}
@keyframes la-luggage-st1 {
  0% { opacity: 0; transform: scale(1.7); animation-timing-function: steps(1, end); }
  20.69% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.207%, 100% { opacity: 1; transform: none; }
}
@keyframes la-luggage-st2 {
  0% { opacity: 0; transform: scale(1.7); animation-timing-function: steps(1, end); }
  33.103% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.621%, 100% { opacity: 1; transform: none; }
}
@keyframes la-luggage-st3 {
  0% { opacity: 0; transform: scale(1.7); animation-timing-function: steps(1, end); }
  45.517% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.034%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-luggage .la-luggage__bag, .la-luggage .la-luggage__paint, .la-luggage .la-luggage__fx-paint, .la-luggage .la-luggage__straps, .la-luggage .la-luggage__fx-handle, .la-luggage .la-luggage__st1, .la-luggage .la-luggage__st2, .la-luggage .la-luggage__st3 { animation: none !important; } }
`

export function LuggageIcon({ size = 24, animate, className, ...props }: LuggageIconProps) {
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
      className={`la-luggage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-luggage-paint-${uid}`}>
          <path className="la-luggage__paint" d="M0 5h24v16H0z" />
        </clipPath>
        <mask id={`la-luggage-stickers-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-luggage__st1" fill="#000" stroke="none" d="M8.9 13.2 5.5 9.8a2.15 2.15 0 0 1 3.05-3.05l.35.35.35-.35a2.15 2.15 0 0 1 3.05 3.05z" />
          <path className="la-luggage__st2" fill="#000" stroke="none" d="m15.9 7.6 1.15 2.33 2.57.37-1.86 1.82.44 2.56-2.3-1.21-2.3 1.21.44-2.56-1.86-1.82 2.57-.37z" />
          <path className="la-luggage__st3" fill="#000" fillRule="evenodd" stroke="none" d="M11.7 13.7a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2zm0 1.7a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z" />
          <circle cx="8" cy="20" r="3" fill="#000" stroke="none" />
          <circle cx="16" cy="20" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-luggage__bag">
        <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
        <path className="la-luggage__straps" d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" />
        <path className="la-luggage__fx-handle" d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M10 20h4" />
        <circle cx="16" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <g mask={`url(#la-luggage-stickers-${uid})`}>
          <g clipPath={`url(#la-luggage-paint-${uid})`}>
            <path className="la-luggage__fx-paint" fill="currentColor" d="M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LuggageIcon
