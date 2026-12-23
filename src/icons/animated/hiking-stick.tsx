import type { SVGProps } from 'react'

export interface HikingStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// To the top: the stick is lifted and planted, stride after stride, and with every plant the mountain ahead comes closer, until the
// last one plants a flag on the summit.
const css = `
.la-hiking-stick { overflow: visible; }
.la-hiking-stick .la-hiking-stick__stick { transform-box: view-box; transform-origin: 17px 7px; }
.la-hiking-stick .la-hiking-stick__fx-peak { opacity: 0; transform-box: view-box; transform-origin: 4px 11.5px; }
.la-hiking-stick .la-hiking-stick__fx-flag { opacity: 0; transform-box: view-box; transform-origin: 4px 2px; }
.la-hiking-stick:hover .la-hiking-stick__stick, .la-hiking-stick.la-on .la-hiking-stick__stick { animation: la-hiking-stick-stick 1.4s both; }
.la-hiking-stick:hover .la-hiking-stick__fx-peak, .la-hiking-stick.la-on .la-hiking-stick__fx-peak { animation: la-hiking-stick-fx-peak 1.4s both; }
.la-hiking-stick:hover .la-hiking-stick__fx-flag, .la-hiking-stick.la-on .la-hiking-stick__fx-flag { animation: la-hiking-stick-fx-flag 1.4s both; }
@keyframes la-hiking-stick-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.86% { transform: translate(1.5px, -2px) rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.71% { transform: translate(-.6px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.86% { transform: translate(1.5px, -2px) rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.71% { transform: translate(-.6px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.86% { transform: translate(1.5px, -2px) rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.71% { transform: translate(-.6px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.86% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hiking-stick-fx-peak {
  0% { opacity: 0; transform: scale(.42); animation-timing-function: steps(1, end); }
  15.71% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.43% { opacity: 1; transform: scale(.45); animation-timing-function: linear; }
  35.71% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.86% { opacity: 1; transform: scale(.72); animation-timing-function: linear; }
  55.71% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.86% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.14% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  92.86% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-hiking-stick-fx-flag {
  0% { opacity: 0; transform: translateY(3px); animation-timing-function: steps(1, end); }
  61.43% { opacity: 1; transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.57% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hiking-stick .la-hiking-stick__stick, .la-hiking-stick .la-hiking-stick__fx-peak, .la-hiking-stick .la-hiking-stick__fx-flag { animation: none !important; } }
`

export function HikingStickIcon({ size = 24, animate, className, ...props }: HikingStickIconProps) {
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
      className={`la-hiking-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hiking-stick__fx-peak" fill="currentColor" stroke="none">
        <path className="la-hiking-stick__fx-flag" d="M3.2 3V-4a.8.8 0 0 1 1.2-.7l4 2.1a.7.7 0 0 1 0 1.3L5 .4V3z" />
        <path className="la-hiking-stick__fx-peak-rock" d="M3.3 1.9a1 1 0 0 1 1.6 0L10 9.9a1 1 0 0 1-.8 1.6H-3.2a1 1 0 0 1-.9-1.5l3-4.9a1 1 0 0 1 1.7 0l.4.6z" />
      </g>
      <g className="la-hiking-stick__stick">
        <path d="M13.5 10.5 2 22" />
        <path d="M16.352 11.648a1.205 1.205 0 0 1-1.704 0l-2.296-2.296a1.205 1.205 0 0 1 0-1.704l.72-.72a2 2 0 0 1 1.022-.546l.599-.12a2 2 0 0 0 1.569-1.57l.12-.598a2 2 0 0 1 .546-1.022l.72-.72a1.205 1.205 0 0 1 1.704 0l2.296 2.296a1.205 1.205 0 0 1 0 1.704l-6.02 6.02a1 1 0 1 0 3 3l.201-.201A7.4 7.4 0 0 0 21 9.93V7" />
        <path d="m6 21-3-3" />
      </g>
    </svg>
  )
}

export default HikingStickIcon
