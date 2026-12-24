import type { SVGProps } from 'react'

export interface BracketsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A list of values: the brackets clap together, then are pushed wide apart as three values land between them
// one after another; the values clear and the brackets close back to their place.
const css = `
.la-brackets .la-brackets__fx-value1, .la-brackets .la-brackets__fx-value2, .la-brackets .la-brackets__fx-value3 { opacity: 0; }
.la-brackets:hover .la-brackets__right, .la-brackets.la-on .la-brackets__right { animation: la-brackets-right 1s both; }
.la-brackets:hover .la-brackets__left, .la-brackets.la-on .la-brackets__left { animation: la-brackets-left 1s both; }
.la-brackets .la-brackets__fx-value1 { transform-box: view-box; transform-origin: 7px 12px; }
.la-brackets:hover .la-brackets__fx-value1, .la-brackets.la-on .la-brackets__fx-value1 { animation: la-brackets-value1 1s both; }
.la-brackets .la-brackets__fx-value2 { transform-box: view-box; transform-origin: 12px 12px; }
.la-brackets:hover .la-brackets__fx-value2, .la-brackets.la-on .la-brackets__fx-value2 { animation: la-brackets-value2 1s both; }
.la-brackets .la-brackets__fx-value3 { transform-box: view-box; transform-origin: 17px 12px; }
.la-brackets:hover .la-brackets__fx-value3, .la-brackets.la-on .la-brackets__fx-value3 { animation: la-brackets-value3 1s both; }
@keyframes la-brackets-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  15% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 74% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-brackets-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  15% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 74% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-brackets-value1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  76.4%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-brackets-value2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  80.4%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-brackets-value3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  84.4%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-brackets .la-brackets__right, .la-brackets .la-brackets__left, .la-brackets .la-brackets__fx-value1, .la-brackets .la-brackets__fx-value2, .la-brackets .la-brackets__fx-value3 { animation: none !important; } }
`

export function BracketsIcon({ size = 24, animate, className, ...props }: BracketsIconProps) {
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
      className={`la-brackets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-brackets__right" d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3" />
      <path className="la-brackets__left" d="M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
      <path className="la-brackets__fx-value1" strokeWidth={3.4} d="M7 12h.01" />
      <path className="la-brackets__fx-value2" strokeWidth={3.4} d="M12 12h.01" />
      <path className="la-brackets__fx-value3" strokeWidth={3.4} d="M17 12h.01" />
    </svg>
  )
}

export default BracketsIcon
