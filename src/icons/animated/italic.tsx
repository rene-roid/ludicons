import { useId, type SVGProps } from 'react'

export interface ItalicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Formatting text: a selection is swept across the letter, which shows through it as a cut-out; inside the selection
// the letter clicks upright to plain text, then the italic is applied and it is thrown into its slant, and the
// selection runs off. Two masks invert the ink: one cuts the letter out of the block, one the block out of the letter.
const css = `
.la-italic .la-italic__fx-block { transform-box: view-box; transform-origin: 1px 12px; opacity: 0; }
.la-italic .la-italic__fx-select { opacity: 0; }
.la-italic .la-italic__letter { transform-box: view-box; transform-origin: 9px 20px; }
.la-italic:hover .la-italic__fx-select, .la-italic.la-on .la-italic__fx-select { animation: la-italic-show 1.15s steps(1, end) both; }
.la-italic:hover .la-italic__fx-block, .la-italic.la-on .la-italic__fx-block { animation: la-italic-select 1.15s both; }
.la-italic:hover .la-italic__letter, .la-italic.la-on .la-italic__letter { animation: la-italic-format 1.15s both; }
@keyframes la-italic-show {
  0% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-italic-select {
  0%, 3% { opacity: 1; transform: translateX(0) scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 74% { opacity: 1; transform: translateX(0) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { opacity: 1; transform: translateX(22px) scaleX(0); }
}
@keyframes la-italic-format {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 49% { transform: skewX(20.556deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-italic .la-italic__fx-select, .la-italic .la-italic__fx-block, .la-italic .la-italic__letter { animation: none !important; } }
`

export function ItalicIcon({ size = 24, animate, className, ...props }: ItalicIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-italic${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-letter`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-italic__letter" stroke="#000">
            <line x1="19" x2="10" y1="4" y2="4" />
            <line x1="14" x2="5" y1="20" y2="20" />
            <line x1="15" x2="9" y1="4" y2="20" />
          </g>
        </mask>
        <mask id={`${id}-block`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-italic__fx-block" x="1" y="1" width="22" height="22" rx="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-italic__fx-select" mask={`url(#${id}-letter)`}>
        <rect className="la-italic__fx-block" x="1" y="1" width="22" height="22" rx="2" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${id}-block)`}>
        <g className="la-italic__letter">
          <line x1="19" x2="10" y1="4" y2="4" />
          <line x1="14" x2="5" y1="20" y2="20" />
          <line x1="15" x2="9" y1="4" y2="20" />
        </g>
      </g>
    </svg>
  )
}

export default ItalicIcon
