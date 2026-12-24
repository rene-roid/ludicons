import { useId, type SVGProps } from 'react'

export interface ProjectorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Film night: the lamp comes on, the light rays shoot out and open up into a lit picture that counts down 3, 2, 1, and the film
// starts: a love story. Then the lamp goes out and the picture folds back into the lens.
const css = `
.la-projector .la-projector__fx-lamp, .la-projector .la-projector__fx-picture { opacity: 0; }
.la-projector .la-projector__fx-picture { transform-box: view-box; transform-origin: 9px 9px; }
.la-projector .la-projector__fx-three, .la-projector .la-projector__fx-two, .la-projector .la-projector__fx-one, .la-projector .la-projector__fx-heart { opacity: 0; }
.la-projector .la-projector__fx-heart { transform-box: view-box; transform-origin: 9px 4.4px; }
.la-projector:hover .la-projector__left, .la-projector.la-on .la-projector__left { animation: la-projector-left 1.2s both, la-projector-rays 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__mid, .la-projector.la-on .la-projector__mid { animation: la-projector-mid 1.2s both, la-projector-rays 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__right, .la-projector.la-on .la-projector__right { animation: la-projector-right 1.2s both, la-projector-rays 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__fx-lamp, .la-projector.la-on .la-projector__fx-lamp { animation: la-projector-lamp 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__fx-picture, .la-projector.la-on .la-projector__fx-picture { animation: la-projector-picture-on 1.2s steps(1, end) both, la-projector-picture 1.2s both; }
.la-projector:hover .la-projector__fx-three, .la-projector.la-on .la-projector__fx-three { animation: la-projector-three 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__fx-two, .la-projector.la-on .la-projector__fx-two { animation: la-projector-two 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__fx-one, .la-projector.la-on .la-projector__fx-one { animation: la-projector-one 1.2s steps(1, end) both; }
.la-projector:hover .la-projector__fx-heart, .la-projector.la-on .la-projector__fx-heart { animation: la-projector-heart 1.2s steps(1, end) both, la-projector-beat 1.2s both; }
@keyframes la-projector-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.83% { transform: translate(-1.2px, -1.2px); }
  90.83% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.17%, 100% { transform: none; }
}
@keyframes la-projector-rays {
  0% { opacity: 1; }
  10.83% { opacity: 0; }
  90.83%, 100% { opacity: 1; }
}
@keyframes la-projector-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.83% { transform: translate(0px, -1.6px); }
  90.83% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.17%, 100% { transform: none; }
}
@keyframes la-projector-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.83% { transform: translate(1.2px, -1.2px); }
  90.83% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.17%, 100% { transform: none; }
}
@keyframes la-projector-lamp {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-projector-picture-on {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-projector-picture {
  0%, 10.83% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 82.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: scale(.3); }
}
@keyframes la-projector-three {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  30.83%, 100% { opacity: 0; }
}
@keyframes la-projector-two {
  0% { opacity: 0; }
  30.83% { opacity: 1; }
  46.67%, 100% { opacity: 0; }
}
@keyframes la-projector-one {
  0% { opacity: 0; }
  46.67% { opacity: 1; }
  62.5%, 100% { opacity: 0; }
}
@keyframes la-projector-heart {
  0% { opacity: 0; }
  62.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-projector-beat {
  0%, 62.5% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-projector .la-projector__left, .la-projector .la-projector__mid, .la-projector .la-projector__right, .la-projector .la-projector__fx-lamp, .la-projector .la-projector__fx-picture, .la-projector .la-projector__fx-three, .la-projector .la-projector__fx-two, .la-projector .la-projector__fx-one, .la-projector .la-projector__fx-heart { animation: none !important; } }
`

export function ProjectorIcon({ size = 24, animate, className, ...props }: ProjectorIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const filmId = `la-projector-film-${uid}`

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
      className={`la-projector${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={filmId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black" strokeWidth={1.7}>
            <path className="la-projector__fx-three" d="M7 1.9h3.8L8.7 3.9a1.5 1.5 0 1 1-1.9 2.2" />
            <path className="la-projector__fx-two" d="M7 3.2a2 1.5 0 0 1 3.9.3C10.9 4.8 8 5.4 7 6.7h4.1" />
            <path className="la-projector__fx-one" d="M7.7 3 9.4 1.9v4.9" />
            <path className="la-projector__fx-heart" stroke="none" fill="black" d="M9 7.3C4.6 4.6 5.4 1.5 7.3 1.5c.8 0 1.4.5 1.7 1.1.3-.6.9-1.1 1.7-1.1 1.9 0 2.7 3.1-1.7 5.8z" />
          </g>
        </mask>
      </defs>
      <path className="la-projector__left" d="M5 7 3 5" />
      <path className="la-projector__mid" d="M9 6V3" />
      <path className="la-projector__right" d="m13 7 2-2" />
      <g mask={`url(#${filmId})`}>
        <rect className="la-projector__fx-picture" x="1" y=".3" width="16" height="7.9" rx="1.5" fill="currentColor" stroke="none" />
      </g>
      <circle cx="9" cy="13" r="3" />
      <circle className="la-projector__fx-lamp" cx="9" cy="13" r="3" fill="currentColor" />
      <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" />
      <path d="M16 16h2" />
    </svg>
  )
}

export default ProjectorIcon
