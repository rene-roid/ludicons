import { useId, type SVGProps } from 'react'

export interface PaperclipPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It looks like you are writing a letter: the paperclip stands up to attention and opens a pair of big round eyes, looks
// left, looks right, blinks at you, and lies down to be a paperclip again.
const css = `
.la-paperclip-playful .la-paperclip-playful__clip { transform-box: view-box; transform-origin: 11.6px 11.8px; }
.la-paperclip-playful .la-paperclip-playful__gap, .la-paperclip-playful .la-paperclip-playful__fx-eye { transform: scale(0); }
.la-paperclip-playful .la-paperclip-playful__gap, .la-paperclip-playful .la-paperclip-playful__fx-eye, .la-paperclip-playful .la-paperclip-playful__fx-eye-ball { transform-box: fill-box; transform-origin: center; }
.la-paperclip-playful:hover .la-paperclip-playful__clip, .la-paperclip-playful.la-on .la-paperclip-playful__clip { animation: la-paperclip-playful-clip 1.2s both; }
.la-paperclip-playful:hover .la-paperclip-playful__gap, .la-paperclip-playful.la-on .la-paperclip-playful__gap, .la-paperclip-playful:hover .la-paperclip-playful__fx-eye, .la-paperclip-playful.la-on .la-paperclip-playful__fx-eye { animation: la-paperclip-playful-gap 1.2s both; }
.la-paperclip-playful:hover .la-paperclip-playful__fx-eye-look, .la-paperclip-playful.la-on .la-paperclip-playful__fx-eye-look { animation: la-paperclip-playful-fx-eye-look 1.2s both; }
.la-paperclip-playful:hover .la-paperclip-playful__fx-eye-ball, .la-paperclip-playful.la-on .la-paperclip-playful__fx-eye-ball { animation: la-paperclip-playful-fx-eye-ball 1.2s both; }
@keyframes la-paperclip-playful-clip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: rotate(-45deg) scale(.87); animation-timing-function: steps(1, end); }
  84.17% { transform: rotate(-45deg) scale(.87); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-paperclip-playful-gap {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  12.5% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: none; animation-timing-function: steps(1, end); }
  83.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.33% { transform: scale(.3); animation-timing-function: steps(1, end); }
  88.42%, 100% { transform: scale(0); }
}
@keyframes la-paperclip-playful-fx-eye-look {
  0% { transform: none; animation-timing-function: steps(1, end); }
  24.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17% { transform: translate(-1.05px, .4px); animation-timing-function: steps(1, end); }
  41.67% { transform: translate(-1.05px, .4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: translate(1.05px, .4px); animation-timing-function: steps(1, end); }
  60% { transform: translate(1.05px, .4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-paperclip-playful-fx-eye-ball {
  0% { transform: none; animation-timing-function: steps(1, end); }
  67.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.83% { transform: scaleY(.32); animation-timing-function: steps(1, end); }
  75.83% { transform: scaleY(.32); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-paperclip-playful .la-paperclip-playful__clip, .la-paperclip-playful .la-paperclip-playful__gap, .la-paperclip-playful .la-paperclip-playful__fx-eye, .la-paperclip-playful .la-paperclip-playful__fx-eye-look, .la-paperclip-playful .la-paperclip-playful__fx-eye-ball { animation: none !important; } }
`

export function PaperclipPlayfulIcon({ size = 24, animate, className, ...props }: PaperclipPlayfulIconProps) {
  const id = `la-paperclip-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-paperclip-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-paperclip-playful__gap" cx="8.4" cy="7.7" r="4.6" fill="#000" stroke="none" />
          <circle className="la-paperclip-playful__gap" cx="15.6" cy="7.7" r="4.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-eyes)`}>
        <path className="la-paperclip-playful__clip" d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />
      </g>
      <g className="la-paperclip-playful__fx-eye">
        <g className="la-paperclip-playful__fx-eye-ball">
          <circle className="la-paperclip-playful__fx-eye-ball-art" cx="8.4" cy="7.7" r="3" strokeWidth={1.5} />
          <circle className="la-paperclip-playful__fx-eye-look" cx="8.4" cy="7.7" r="1.25" fill="currentColor" stroke="none" />
        </g>
      </g>
      <g className="la-paperclip-playful__fx-eye">
        <g className="la-paperclip-playful__fx-eye-ball">
          <circle className="la-paperclip-playful__fx-eye-ball-art" cx="15.6" cy="7.7" r="3" strokeWidth={1.5} />
          <circle className="la-paperclip-playful__fx-eye-look" cx="15.6" cy="7.7" r="1.25" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default PaperclipPlayfulIcon
