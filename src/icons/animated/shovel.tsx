import { useId, type SVGProps } from 'react'

export interface ShovelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody lives here: the ground comes up, the shovel is driven into it twice and kicks up clods of earth, and a mole
// pops its head out to see who is digging. It blinks and ducks under again, and the shovel is pulled out.
const css = `
.la-shovel { overflow: visible; }
.la-shovel .la-shovel__fx-earth, .la-shovel .la-shovel__fx-mole, .la-shovel .la-shovel__fx-clod-a, .la-shovel .la-shovel__fx-clod-b { opacity: 0; }
.la-shovel .la-shovel__fx-clod-a, .la-shovel .la-shovel__fx-clod-b { transform-origin: 0 0; }
.la-shovel__eyes { transform-box: view-box; transform-origin: 19.5px 16px; }
.la-shovel:hover .la-shovel__shovel, .la-shovel.la-on .la-shovel__shovel { animation: la-shovel-shovel 1.4s both; }
.la-shovel:hover .la-shovel__ground, .la-shovel.la-on .la-shovel__ground { animation: la-shovel-ground 1.4s both; }
.la-shovel:hover .la-shovel__fx-earth, .la-shovel.la-on .la-shovel__fx-earth { animation: la-shovel-earth 1.4s both; }
.la-shovel:hover .la-shovel__fx-mole, .la-shovel.la-on .la-shovel__fx-mole { animation: la-shovel-mole 1.4s both; }
.la-shovel:hover .la-shovel__eyes, .la-shovel.la-on .la-shovel__eyes { animation: la-shovel-eyes 1.4s both; }
.la-shovel:hover .la-shovel__fx-clod-a, .la-shovel.la-on .la-shovel__fx-clod-a { animation: la-shovel-clod-a 1.4s both; }
.la-shovel:hover .la-shovel__fx-clod-b, .la-shovel.la-on .la-shovel__fx-clod-b { animation: la-shovel-clod-b 1.4s both; }
@keyframes la-shovel-shovel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19%, 23% { transform: translate(-3px, 3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39%, 76% { transform: translate(-3px, 3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-shovel-ground {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11%, 82% { transform: translateY(-8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shovel-earth {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11%, 82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-shovel-mole {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-shovel-eyes {
  0%, 60% { transform: none; animation-timing-function: steps(1, end); }
  61% { transform: scaleY(.15); animation-timing-function: steps(1, end); }
  65%, 100% { transform: none; }
}
@keyframes la-shovel-clod-a {
  0% { opacity: 0; transform: translate(4.5px, 18px); animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: translate(4.5px, 18px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; transform: translate(3.5px, 6.5px) rotate(60deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38% { opacity: 1; transform: translate(1.5px, 20px) rotate(130deg); animation-timing-function: steps(1, end); }
  38.5%, 100% { opacity: 0; transform: translate(1.5px, 20px) rotate(130deg); }
}
@keyframes la-shovel-clod-b {
  0% { opacity: 0; transform: translate(5px, 18px); animation-timing-function: steps(1, end); }
  39% { opacity: 1; transform: translate(5px, 18px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: translate(7px, 5.5px) rotate(60deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58% { opacity: 1; transform: translate(3px, 20px) rotate(130deg); animation-timing-function: steps(1, end); }
  58.5%, 100% { opacity: 0; transform: translate(3px, 20px) rotate(130deg); }
}
@media (prefers-reduced-motion: reduce) { .la-shovel .la-shovel__shovel, .la-shovel .la-shovel__ground, .la-shovel .la-shovel__fx-earth, .la-shovel .la-shovel__fx-mole, .la-shovel .la-shovel__eyes, .la-shovel .la-shovel__fx-clod-a, .la-shovel .la-shovel__fx-clod-b { animation: none !important; } }
`

export function ShovelIcon({ size = 24, animate, className, ...props }: ShovelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const groundId = `la-shovel-ground-${uid}`
  const frameId = `la-shovel-frame-${uid}`
  const denId = `la-shovel-den-${uid}`
  const eyesId = `la-shovel-eyes-${uid}`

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
      className={`la-shovel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={groundId} maskUnits="userSpaceOnUse" stroke="none" x="-8" y="-10" width="44" height="44">
          <rect className="la-shovel__ground" x="-8" y="-20" width="44" height="47.5" fill="white" />
        </mask>
        <mask id={frameId} maskUnits="userSpaceOnUse" stroke="none" x="-2" y="0" width="28" height="24">
          <rect x="-2" width="28" height="24" fill="white" />
        </mask>
        <mask id={denId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="19.5" fill="white" />
        </mask>
        <mask id={eyesId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="40">
          <rect width="24" height="40" fill="white" />
          <g className="la-shovel__eyes" fill="black">
            <circle cx="18" cy="16" r="1.05" />
            <circle cx="21" cy="16" r="1.05" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${groundId})`}>
        <g className="la-shovel__shovel">
          <path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z" />
          <path d="M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z" />
          <path d="m9 15 7.879-7.878" />
        </g>
      </g>
      {/* the ground, the clods and the mole */}
      <path className="la-shovel__fx-clod-a" fill="currentColor" stroke="none" d="M-1.8-.4-.6-1.8l1.7.3.8 1.6L.6 1.7l-1.8-.2z" />
      <path className="la-shovel__fx-clod-b" fill="currentColor" stroke="none" d="M-1.8-.4-.6-1.8l1.7.3.8 1.6L.6 1.7l-1.8-.2z" />
      <g mask={`url(#${denId})`}>
        <path className="la-shovel__fx-mole" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} d="M15.2 21v-4.2a4.3 4.3 0 0 1 8.6 0V21z" />
      </g>
      <g mask={`url(#${frameId})`}>
        <rect className="la-shovel__fx-earth" x="-.8" y="19" width="25.6" height="4.6" rx="1.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ShovelIcon
