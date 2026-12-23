import type { SVGProps } from 'react'

export interface DrumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A drum fill: the sticks strike the head in turn, left, right, left, right, and the drum jumps under every hit.
const css = `
.la-drum .la-drum__left { transform-box: view-box; transform-origin: 2px 2px; }
.la-drum .la-drum__right { transform-box: view-box; transform-origin: 22px 2px; }
.la-drum:hover .la-drum__left, .la-drum.la-on .la-drum__left { animation: la-drum-left 1.1s both; }
.la-drum:hover .la-drum__right, .la-drum.la-on .la-drum__right { animation: la-drum-right 1.1s both; }
.la-drum:hover .la-drum__shell, .la-drum.la-on .la-drum__shell { animation: la-drum-hit 1.1s both; }
@keyframes la-drum-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  12%, 14% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  22%, 46% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  58%, 60% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  68%, 100% { transform: none; }
}
@keyframes la-drum-right {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  35%, 37% { transform: rotate(27deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  45%, 69% { transform: none; animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  81%, 83% { transform: rotate(27deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  91%, 100% { transform: none; }
}
@keyframes la-drum-hit {
  0%, 21% { transform: none; }
  24% { transform: translateY(1.1px); animation-timing-function: ease-out; }
  32%, 44% { transform: none; }
  47% { transform: translateY(1.1px); animation-timing-function: ease-out; }
  55%, 67% { transform: none; }
  70% { transform: translateY(1.1px); animation-timing-function: ease-out; }
  78%, 90% { transform: none; }
  93% { transform: translateY(1.1px); animation-timing-function: ease-out; }
  100% { transform: none; }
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
