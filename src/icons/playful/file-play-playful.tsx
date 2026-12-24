import type { SVGProps } from 'react'

export interface FilePlayPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Press play: the triangle is pressed in, solid, and the film starts: a little man on the page does his jumping jacks, up, up, up,
// with his arms and legs flung wide; then the film is over and there is the play button again.
// The fold makes way for the film.
const css = `
.la-file-play-playful__play { transform-box: view-box; transform-origin: 11.4px 14px; }
.la-file-play-playful__fx-film-arm-l, .la-file-play-playful__fx-film-arm-r { transform-box: view-box; transform-origin: 10.9px 13.6px; }
.la-file-play-playful__fx-film-leg-l, .la-file-play-playful__fx-film-leg-r { transform-box: view-box; transform-origin: 10.9px 16.2px; }
.la-file-play-playful__fx-film { opacity: 0; }
.la-file-play-playful:hover .la-file-play-playful__fold, .la-file-play-playful.la-on .la-file-play-playful__fold { animation: la-file-play-playful-cut 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__play, .la-file-play-playful.la-on .la-file-play-playful__play { animation: la-file-play-playful-press 1.2s both, la-file-play-playful-cut 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__face, .la-file-play-playful.la-on .la-file-play-playful__face { animation: la-file-play-playful-ink 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film, .la-file-play-playful.la-on .la-file-play-playful__fx-film { animation: la-file-play-playful-film 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film-jump, .la-file-play-playful.la-on .la-file-play-playful__fx-film-jump { animation: la-file-play-playful-jump 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film-arm-l, .la-file-play-playful.la-on .la-file-play-playful__fx-film-arm-l { animation: la-file-play-playful-arm-l 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film-arm-r, .la-file-play-playful.la-on .la-file-play-playful__fx-film-arm-r { animation: la-file-play-playful-arm-r 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film-leg-l, .la-file-play-playful.la-on .la-file-play-playful__fx-film-leg-l { animation: la-file-play-playful-leg-l 1.2s both; }
.la-file-play-playful:hover .la-file-play-playful__fx-film-leg-r, .la-file-play-playful.la-on .la-file-play-playful__fx-film-leg-r { animation: la-file-play-playful-leg-r 1.2s both; }
@keyframes la-file-play-playful-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8% { transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 86% { transform: scale(1.12); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-file-play-playful-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-play-playful-ink {
  0%, 7% { fill: transparent; animation-timing-function: steps(1, end); }
  7.1%, 90% { fill: currentColor; animation-timing-function: linear; }
  97%, 100% { fill: transparent; }
}
@keyframes la-file-play-playful-film {
  0%, 14.9% { opacity: 0; }
  15%, 86% { opacity: 1; }
  86.1%, 100% { opacity: 0; }
}
@keyframes la-file-play-playful-jump {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 30% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 53% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 77% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86%, 100% { transform: none; }
}
@keyframes la-file-play-playful-arm-l {
  0%, 18% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 30% { transform: rotate(122deg); animation-timing-function: ease-in-out; }
  40%, 41% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 53% { transform: rotate(122deg); animation-timing-function: ease-in-out; }
  63%, 64% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 77% { transform: rotate(122deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: rotate(30deg); }
}
@keyframes la-file-play-playful-arm-r {
  0%, 18% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 30% { transform: rotate(-122deg); animation-timing-function: ease-in-out; }
  40%, 41% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 53% { transform: rotate(-122deg); animation-timing-function: ease-in-out; }
  63%, 64% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 77% { transform: rotate(-122deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: rotate(-30deg); }
}
@keyframes la-file-play-playful-leg-l {
  0%, 18% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 30% { transform: rotate(40deg); animation-timing-function: ease-in-out; }
  40%, 41% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 53% { transform: rotate(40deg); animation-timing-function: ease-in-out; }
  63%, 64% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 77% { transform: rotate(40deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: rotate(15deg); }
}
@keyframes la-file-play-playful-leg-r {
  0%, 18% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 30% { transform: rotate(-40deg); animation-timing-function: ease-in-out; }
  40%, 41% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 53% { transform: rotate(-40deg); animation-timing-function: ease-in-out; }
  63%, 64% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 77% { transform: rotate(-40deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: rotate(-15deg); }
}
@media (prefers-reduced-motion: reduce) { .la-file-play-playful .la-file-play-playful__fold, .la-file-play-playful .la-file-play-playful__play, .la-file-play-playful .la-file-play-playful__face, .la-file-play-playful .la-file-play-playful__fx-film, .la-file-play-playful .la-file-play-playful__fx-film-jump, .la-file-play-playful .la-file-play-playful__fx-film-arm-l, .la-file-play-playful .la-file-play-playful__fx-film-arm-r, .la-file-play-playful .la-file-play-playful__fx-film-leg-l, .la-file-play-playful .la-file-play-playful__fx-film-leg-r { animation: none !important; } }
`

export function FilePlayPlayfulIcon({ size = 24, animate, className, ...props }: FilePlayPlayfulIconProps) {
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
      className={`la-file-play-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-play-playful__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-play-playful__play">
        <path className="la-file-play-playful__face" d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" />
      </g>
      <g className="la-file-play-playful__fx-film" transform="translate(-2.17 -5.76) scale(1.3)" strokeWidth={1.55}>
        <g className="la-file-play-playful__fx-film-jump">
          <circle className="la-file-play-playful__fx-film-head" cx="10.9" cy="10.4" r="1.9" fill="currentColor" stroke="none" />
          <path className="la-file-play-playful__fx-film-body" d="M10.9 13.4v2.8" />
          <path className="la-file-play-playful__fx-film-arm-l" d="M10.9 13.6v4" />
          <path className="la-file-play-playful__fx-film-arm-r" d="M10.9 13.6v4" />
          <path className="la-file-play-playful__fx-film-leg-l" d="M10.9 16.2v3.8" />
          <path className="la-file-play-playful__fx-film-leg-r" d="M10.9 16.2v3.8" />
        </g>
      </g>
    </svg>
  )
}

export default FilePlayPlayfulIcon
