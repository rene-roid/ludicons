import type { SVGProps } from 'react'

export interface DrumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A short fill: the sticks strike the head in turn, left and right, and then both together, and the drum gives a
// little under each hit.
const css = `
.la-drum .la-drum__left { transform-box: view-box; transform-origin: 2px 2px; }
.la-drum .la-drum__right { transform-box: view-box; transform-origin: 22px 2px; }
.la-drum:hover .la-drum__left, .la-drum.la-on .la-drum__left { animation: la-drum-left .95s both; }
.la-drum:hover .la-drum__right, .la-drum.la-on .la-drum__right { animation: la-drum-right .95s both; }
.la-drum:hover .la-drum__shell, .la-drum.la-on .la-drum__shell { animation: la-drum-hit .95s both; }
@keyframes la-drum-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.58%, 13.16% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.05%, 45.26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.89%, 60% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.42%, 100% { transform: none; }
}
@keyframes la-drum-right {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.63%, 34.74% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.16%, 45.26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.89%, 60% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.42%, 100% { transform: none; }
}
@keyframes la-drum-hit {
  0%, 20.53% { transform: none; animation-timing-function: linear; }
  22.63% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  33.68%, 42.63% { transform: none; animation-timing-function: linear; }
  44.74% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  55.79%, 67.37% { transform: none; animation-timing-function: linear; }
  70% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-drum .la-drum__left, .la-drum .la-drum__right, .la-drum .la-drum__shell { animation: none !important; } }
`

export function DrumIcon({ size = 24, animate, className, ...props }: DrumIconProps) {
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
      className={`la-drum${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-drum__left" d="m2 2 8 8" />
      <path className="la-drum__right" d="m22 2-8 8" />
      <g className="la-drum__shell">
        <ellipse cx="12" cy="9" rx="10" ry="5" />
        <path d="M7 13.4v7.9" />
        <path d="M12 14v8" />
        <path d="M17 13.4v7.9" />
        <path d="M2 9v8a10 5 0 0 0 20 0V9" />
      </g>
    </svg>
  )
}

export default DrumIcon
