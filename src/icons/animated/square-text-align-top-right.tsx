import { type SVGProps, useId } from 'react'

export interface SquareTextAlignTopRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Setting top right text: the two lines are selected, showing white in a solid block, and deleted, and a caret types
// them again, the caret staying put at the right edge as each letter pushes the line left; the next line hangs under
// it. Everything runs in steps on one timeline.
const css = `
.la-square-text-align-top-right .la-square-text-align-top-right__fx-pick { opacity: 0; }
.la-square-text-align-top-right .la-square-text-align-top-right__fx-pick-two { opacity: 0; }
.la-square-text-align-top-right .la-square-text-align-top-right__fx-caret { opacity: 0; }
.la-square-text-align-top-right:hover .la-square-text-align-top-right__fx-pick, .la-square-text-align-top-right.la-on .la-square-text-align-top-right__fx-pick { animation: la-square-text-align-top-right-pick 1.2s step-end both; }
.la-square-text-align-top-right:hover .la-square-text-align-top-right__fx-pick-two, .la-square-text-align-top-right.la-on .la-square-text-align-top-right__fx-pick-two { animation: la-square-text-align-top-right-pick-two 1.2s step-end both; }
.la-square-text-align-top-right:hover .la-square-text-align-top-right__fx-caret, .la-square-text-align-top-right.la-on .la-square-text-align-top-right__fx-caret { animation: la-square-text-align-top-right-caret 1.2s step-end both; }
.la-square-text-align-top-right:hover .la-square-text-align-top-right__one, .la-square-text-align-top-right.la-on .la-square-text-align-top-right__one { animation: la-square-text-align-top-right-one 1.2s step-end both; }
.la-square-text-align-top-right:hover .la-square-text-align-top-right__two, .la-square-text-align-top-right.la-on .la-square-text-align-top-right__two { animation: la-square-text-align-top-right-two 1.2s step-end both; }
@keyframes la-square-text-align-top-right-pick {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  24.17%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-top-right-pick-two {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  24.17%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-top-right-caret {
  0% { opacity: 0; }
  24.17% { opacity: 1; transform: translate(5px, -5px); }
  33.33% { opacity: 1; transform: translate(5px, -5px); }
  37.92% { opacity: 1; transform: translate(5px, -5px); }
  42.5% { opacity: 1; transform: translate(5px, -5px); }
  47.08% { opacity: 1; transform: translate(5px, -5px); }
  56.67% { opacity: 1; transform: translate(5px, -1px); }
  64.17% { opacity: 1; transform: translate(5px, -1px); }
  70% { opacity: 1; transform: translate(5px, -1px); }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-top-right-one {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  4.17% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  33.33% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 0.25 2.1; stroke-dashoffset: -0.75; }
  37.92% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 0.5 2.1; stroke-dashoffset: -0.5; }
  42.5% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 0.75 2.1; stroke-dashoffset: -0.25; }
  47.08% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  56.67%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-text-align-top-right-two {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  10.83% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  64.17% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 0.5 2.1; stroke-dashoffset: -0.5; }
  70% { opacity: 1; transform: translate(-3px, 0px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  81.67%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-top-right .la-square-text-align-top-right__fx-pick, .la-square-text-align-top-right .la-square-text-align-top-right__fx-pick-two, .la-square-text-align-top-right .la-square-text-align-top-right__fx-caret, .la-square-text-align-top-right .la-square-text-align-top-right__one, .la-square-text-align-top-right .la-square-text-align-top-right__two { animation: none !important; } }
`

export function SquareTextAlignTopRightIcon({ size = 24, animate, className, ...props }: SquareTextAlignTopRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-text-align-top-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-text-align-top-right-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.2} d="M9 7h8M13 11h4" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-text-align-top-right__one" pathLength={1} d="M9 7h8" />
      <path className="la-square-text-align-top-right__two" pathLength={1} d="M13 11h4" />
      <g mask={`url(#la-square-text-align-top-right-ink-${uid})`} fill="currentColor" stroke="none">
        <path className="la-square-text-align-top-right__fx-pick" d="M7 5h12v4h-12z" />
        <path className="la-square-text-align-top-right__fx-pick-two" d="M11 9h8v4h-8z" />
      </g>
      <path className="la-square-text-align-top-right__fx-caret" strokeLinecap="butt" d="M12 10v4" />
    </svg>
  )
}

export default SquareTextAlignTopRightIcon
