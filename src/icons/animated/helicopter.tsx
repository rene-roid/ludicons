import type { SVGProps } from 'react'

export interface HelicopterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Take-off: both rotors spin up (seen edge-on, the blades sweep long and short), the machine lifts, dips its nose and
// swings forward under the rotor, then flares nose-up and settles level.
const css = `
.la-helicopter__craft { transform-box: view-box; transform-origin: 14px 3px; }
.la-helicopter__rotor { transform-box: view-box; transform-origin: 14px 3px; }
.la-helicopter__tail { transform-box: view-box; transform-origin: 2px 13px; }
.la-helicopter:hover .la-helicopter__craft, .la-helicopter.la-on .la-helicopter__craft { animation: la-helicopter-fly 1.2s both; }
.la-helicopter:hover .la-helicopter__rotor, .la-helicopter.la-on .la-helicopter__rotor { animation: la-helicopter-rotor 1.2s linear both; }
.la-helicopter:hover .la-helicopter__tail, .la-helicopter.la-on .la-helicopter__tail { animation: la-helicopter-tail 1.2s linear both; }
@keyframes la-helicopter-rotor {
  0% { transform: none; }
  8% { transform: scaleX(.3); }
  16% { transform: none; }
  22% { transform: scaleX(.3); }
  28% { transform: none; }
  34% { transform: scaleX(.3); }
  40% { transform: none; }
  46% { transform: scaleX(.3); }
  52% { transform: none; }
  58% { transform: scaleX(.3); }
  64% { transform: none; }
  71% { transform: scaleX(.3); }
  79% { transform: none; }
  87% { transform: scaleX(.3); animation-timing-function: ease-out; }
  98%, 100% { transform: none; }
}
@keyframes la-helicopter-tail {
  0% { transform: none; }
  8%, 22%, 34%, 46%, 58%, 71%, 87% { transform: scaleY(.3); }
  16%, 28%, 40%, 52%, 64%, 79% { transform: none; }
  98%, 100% { transform: none; }
}
@keyframes la-helicopter-fly {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  42%, 50% { transform: translate(.8px, -.6px) rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  74% { transform: translate(-.5px, -.4px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-helicopter .la-helicopter__craft, .la-helicopter .la-helicopter__rotor, .la-helicopter .la-helicopter__tail { animation: none !important; } }
`

export function HelicopterIcon({ size = 24, animate, className, ...props }: HelicopterIconProps) {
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
      className={`la-helicopter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-helicopter__craft">
        <path d="M11 17v4" />
        <path d="M14 3v8a2 2 0 0 0 2 2h5.865" />
        <path d="M17 17v4" />
        <path d="M18 17a4 4 0 0 0 4-4 8 6 0 0 0-8-6 6 5 0 0 0-6 5v3a2 2 0 0 0 2 2z" />
        <path className="la-helicopter__tail" d="M2 10v5" />
        <path className="la-helicopter__rotor" d="M6 3h16" />
        <path d="M7 21h14" />
        <path d="M8 13H2" />
      </g>
    </svg>
  )
}

export default HelicopterIcon
