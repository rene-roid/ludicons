import type { SVGProps } from 'react'

export interface PencilIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Editing: the pencil is picked up and writes a bold line of handwriting from left to right, tipping upright as it
// goes, then swings home as the line runs out after it.
const css = `
.la-pencil__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil__fx-ink { opacity: 0; }
.la-pencil:hover .la-pencil__pencil, .la-pencil.la-on .la-pencil__pencil { animation: la-pencil-pencil 1s both; }
.la-pencil:hover .la-pencil__fx-ink, .la-pencil.la-on .la-pencil__fx-ink { animation: la-pencil-fx-ink 1s both, la-pencil-fx-ink-show 1s steps(1, end) both; }
@keyframes la-pencil-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17% { transform: translate(1.4px, -1.4px) rotate(-14deg) scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  19.867% { transform: translate(2.25px, -2.31px) rotate(-15.51deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  22.733% { transform: translate(2.82px, -3.48px) rotate(-16.53deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  25.6% { transform: translate(3.54px, -4.55px) rotate(-17.8deg) scale(0.65); stroke-width: 3.08px; animation-timing-function: linear; }
  28.467% { transform: translate(4.56px, -4.11px) rotate(-19.6deg) scale(0.65); stroke-width: 3.05px; animation-timing-function: linear; }
  31.333% { transform: translate(5.19px, -2.97px) rotate(-20.72deg) scale(0.69); stroke-width: 2.88px; animation-timing-function: linear; }
  34.2% { transform: translate(5.88px, -1.88px) rotate(-21.95deg) scale(0.73); stroke-width: 2.72px; animation-timing-function: linear; }
  37.067% { transform: translate(6.95px, -2.04px) rotate(-23.84deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  39.933% { transform: translate(7.63px, -3.15px) rotate(-25.05deg) scale(0.67); stroke-width: 2.99px; animation-timing-function: linear; }
  42.8% { transform: translate(8.36px, -4.22px) rotate(-26.34deg) scale(0.62); stroke-width: 3.23px; animation-timing-function: linear; }
  45.667% { transform: translate(9.44px, -4.05px) rotate(-28.27deg) scale(0.62); stroke-width: 3.23px; animation-timing-function: linear; }
  48.533% { transform: translate(10.16px, -2.97px) rotate(-29.54deg) scale(0.66); stroke-width: 3.03px; animation-timing-function: linear; }
  51.4% { transform: translate(10.98px, -1.97px) rotate(-30.99deg) scale(0.69); stroke-width: 2.88px; animation-timing-function: linear; }
  54.267% { transform: translate(12.06px, -2.39px) rotate(-32.91deg) scale(0.67); stroke-width: 2.99px; animation-timing-function: linear; }
  57.133% { transform: translate(12.81px, -3.45px) rotate(-34.24deg) scale(0.63); stroke-width: 3.17px; animation-timing-function: linear; }
  60%, 64% { transform: translate(13.8px, -4.21px) rotate(-36deg) scale(0.59); stroke-width: 3.36px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-fx-ink {
  0%, 17% { stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60%, 66% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  86%, 100% { stroke-dasharray: .15 3; stroke-dashoffset: -.9; }
}
@keyframes la-pencil-fx-ink-show {
  0% { opacity: 0; }
  17% { opacity: 1; }
  86%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil .la-pencil__pencil, .la-pencil .la-pencil__fx-ink { animation: none !important; } }
`

export function PencilIcon({ size = 24, animate, className, ...props }: PencilIconProps) {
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
      className={`la-pencil${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pencil__fx-ink" pathLength={1} d="M4 20.6C4.99 20.6 5.49 17.32 6.48 17.32C7.47 17.32 7.97 20.36 8.96 20.36C9.95 20.36 10.45 17.56 11.44 17.56C12.43 17.56 12.93 20.12 13.92 20.12C14.91 20.12 15.41 17.79 16.4 17.79" strokeWidth="2.4" />
      <g className="la-pencil__pencil">
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        <path d="m15 5 4 4" />
      </g>
    </svg>
  )
}

export default PencilIcon
