import { type SVGProps, useId } from 'react'

export interface SquareTextAlignBottomLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Setting bottom left text: the two lines are selected, showing white in a solid block, and deleted, and a caret
// types them again, each letter pushing the caret on from the left edge; Enter pushes the first line up a row, since
// the text stands on the floor of the box. Everything runs in steps on one timeline.
const css = `
.la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-pick { opacity: 0; }
.la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-pick-two { opacity: 0; }
.la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-caret { opacity: 0; }
.la-square-text-align-bottom-left:hover .la-square-text-align-bottom-left__fx-pick, .la-square-text-align-bottom-left.la-on .la-square-text-align-bottom-left__fx-pick { animation: la-square-text-align-bottom-left-pick 1.2s step-end both; }
.la-square-text-align-bottom-left:hover .la-square-text-align-bottom-left__fx-pick-two, .la-square-text-align-bottom-left.la-on .la-square-text-align-bottom-left__fx-pick-two { animation: la-square-text-align-bottom-left-pick-two 1.2s step-end both; }
.la-square-text-align-bottom-left:hover .la-square-text-align-bottom-left__fx-caret, .la-square-text-align-bottom-left.la-on .la-square-text-align-bottom-left__fx-caret { animation: la-square-text-align-bottom-left-caret 1.2s step-end both; }
.la-square-text-align-bottom-left:hover .la-square-text-align-bottom-left__one, .la-square-text-align-bottom-left.la-on .la-square-text-align-bottom-left__one { animation: la-square-text-align-bottom-left-one 1.2s step-end both; }
.la-square-text-align-bottom-left:hover .la-square-text-align-bottom-left__two, .la-square-text-align-bottom-left.la-on .la-square-text-align-bottom-left__two { animation: la-square-text-align-bottom-left-two 1.2s step-end both; }
@keyframes la-square-text-align-bottom-left-pick {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  24.17%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-bottom-left-pick-two {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  24.17%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-bottom-left-caret {
  0% { opacity: 0; }
  24.17% { opacity: 1; transform: translate(-5px, 5px); }
  33.33% { opacity: 1; transform: translate(0px, 5px); }
  37.92% { opacity: 1; transform: translate(2px, 5px); }
  42.5% { opacity: 1; transform: translate(4px, 5px); }
  47.08% { opacity: 1; transform: translate(6px, 5px); }
  56.67% { opacity: 1; transform: translate(-5px, 5px); }
  64.17% { opacity: 1; transform: translate(-0.5px, 5px); }
  70% { opacity: 1; transform: translate(1px, 5px); }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-square-text-align-bottom-left-one {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  4.17% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  33.33% { opacity: 1; transform: translate(0px, 4px); stroke-dasharray: 0.25 2.1; stroke-dashoffset: 0; }
  37.92% { opacity: 1; transform: translate(0px, 4px); stroke-dasharray: 0.5 2.1; stroke-dashoffset: 0; }
  42.5% { opacity: 1; transform: translate(0px, 4px); stroke-dasharray: 0.75 2.1; stroke-dashoffset: 0; }
  47.08% { opacity: 1; transform: translate(0px, 4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  56.67%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-text-align-bottom-left-two {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  10.83% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  64.17% { opacity: 1; transform: none; stroke-dasharray: 0.5 2.1; stroke-dashoffset: 0; }
  70% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  81.67%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-pick, .la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-pick-two, .la-square-text-align-bottom-left .la-square-text-align-bottom-left__fx-caret, .la-square-text-align-bottom-left .la-square-text-align-bottom-left__one, .la-square-text-align-bottom-left .la-square-text-align-bottom-left__two { animation: none !important; } }
`

export function SquareTextAlignBottomLeftIcon({ size = 24, animate, className, ...props }: SquareTextAlignBottomLeftIconProps) {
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
      className={`la-square-text-align-bottom-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-text-align-bottom-left-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.2} d="M7 13h8M7 17h3" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-text-align-bottom-left__one" pathLength={1} d="M7 13h8" />
      <path className="la-square-text-align-bottom-left__two" pathLength={1} d="M7 17h3" />
      <g mask={`url(#la-square-text-align-bottom-left-ink-${uid})`} fill="currentColor" stroke="none">
        <path className="la-square-text-align-bottom-left__fx-pick" d="M5 11h12v4h-12z" />
        <path className="la-square-text-align-bottom-left__fx-pick-two" d="M5 15h7v4h-7z" />
      </g>
      <path className="la-square-text-align-bottom-left__fx-caret" strokeLinecap="butt" d="M12 10v4" />
    </svg>
  )
}

export default SquareTextAlignBottomLeftIcon
