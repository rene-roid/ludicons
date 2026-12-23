import { useId, type SVGProps } from 'react'

export interface MoundShovelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Planting: the shovel digs into the mound twice, and a sprout shoots up out of the earth beside it and opens its two
// leaves, then ducks back under.
const css = `
.la-mound-shovel .la-mound-shovel__fx-sprout, .la-mound-shovel .la-mound-shovel__fx-leaf-l, .la-mound-shovel .la-mound-shovel__fx-leaf-r { opacity: 0; }
.la-mound-shovel .la-mound-shovel__fx-leaf-l { transform-box: view-box; transform-origin: 6.5px 7.4px; }
.la-mound-shovel .la-mound-shovel__fx-leaf-r { transform-box: view-box; transform-origin: 6.5px 8.4px; }
.la-mound-shovel:hover .la-mound-shovel__shovel, .la-mound-shovel.la-on .la-mound-shovel__shovel { animation: la-mound-shovel-shovel 1.25s both; }
.la-mound-shovel:hover .la-mound-shovel__fx-sprout, .la-mound-shovel.la-on .la-mound-shovel__fx-sprout { animation: la-mound-shovel-sprout 1.25s both; }
.la-mound-shovel:hover .la-mound-shovel__fx-leaf-l, .la-mound-shovel.la-on .la-mound-shovel__fx-leaf-l { animation: la-mound-shovel-leaf-l 1.25s both; }
.la-mound-shovel:hover .la-mound-shovel__fx-leaf-r, .la-mound-shovel.la-on .la-mound-shovel__fx-leaf-r { animation: la-mound-shovel-leaf-r 1.25s both; }
@keyframes la-mound-shovel-shovel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7% { transform: translate(.4px, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { transform: translate(-1.6px, 3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translate(.4px, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: translate(-1.6px, 3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-mound-shovel-sprout {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-mound-shovel-leaf-l {
  0% { opacity: 0; transform: scale(.2) rotate(50deg); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(.2) rotate(50deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 1; transform: scale(.2) rotate(50deg); animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; transform: scale(.2) rotate(50deg); }
}
@keyframes la-mound-shovel-leaf-r {
  0% { opacity: 0; transform: scale(.2) rotate(-50deg); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: scale(.2) rotate(-50deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81% { opacity: 1; transform: scale(.2) rotate(-50deg); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: scale(.2) rotate(-50deg); }
}
@media (prefers-reduced-motion: reduce) { .la-mound-shovel .la-mound-shovel__shovel, .la-mound-shovel .la-mound-shovel__fx-sprout, .la-mound-shovel .la-mound-shovel__fx-leaf-l, .la-mound-shovel .la-mound-shovel__fx-leaf-r { animation: none !important; } }
`

export function MoundShovelIcon({ size = 24, animate, className, ...props }: MoundShovelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const airId = `la-mound-shovel-air-${uid}`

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
      className={`la-mound-shovel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={airId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <path fill="black" d="M21 21a1 1 0 0 0 .599-1.801c-1.333-.998-.992-4.21-3.599-4.199-1.271.006-1.5 1-2 1-2.5 0-3.209-4-6.5-4-5.106 0-4 5.107-7.059 7.17A1 1 0 0 0 3 21z" />
        </mask>
      </defs>
      <g mask={`url(#${airId})`}>
        <g className="la-mound-shovel__shovel">
          <path d="m16 16 1.553-3.106a1 1 0 0 0-.447-1.341l-2.212-1.106a1 1 0 0 0-1.341.447l-1.193 2.387" />
          <path d="m20 3-4 8" />
          <path d="m22 4-4-2" />
        </g>
        {/* the sprout that comes up out of the mound */}
        <path className="la-mound-shovel__fx-sprout" d="M6.5 14V7.6" />
        <g className="la-mound-shovel__fx-sprout">
          <path className="la-mound-shovel__fx-leaf-l" fill="currentColor" strokeWidth={1} d="M6.5 7.4C3.4 7.4 1.9 5.6 1.8 2.8 4.9 2.8 6.5 4.6 6.5 7.4z" />
          <path className="la-mound-shovel__fx-leaf-r" fill="currentColor" strokeWidth={1} d="M6.5 8.4C6.5 5.8 7.9 4.4 10.7 4.4 10.7 7 9.2 8.4 6.5 8.4z" />
        </g>
      </g>
      <path d="M21 21a1 1 0 0 0 .599-1.801c-1.333-.998-.992-4.21-3.599-4.199-1.271.006-1.5 1-2 1-2.5 0-3.209-4-6.5-4-5.106 0-4 5.107-7.059 7.17A1 1 0 0 0 3 21z" />
    </svg>
  )
}

export default MoundShovelIcon
