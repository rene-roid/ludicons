import type { SVGProps } from 'react'

export interface RegexIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Star means repeat: the asterisk winds back and clicks round twice, and with each click the character box is repeated, one
// more cell shunted out of its side until there are three in a row, then they shut back into one.
const css = `
.la-regex .la-regex__star { transform-box: view-box; transform-origin: 17px 8px; }
.la-regex .la-regex__fx-cell2, .la-regex .la-regex__fx-cell3 { opacity: 0; }
.la-regex:hover .la-regex__star, .la-regex.la-on .la-regex__star { animation: la-regex-click 1.1s both; }
.la-regex:hover .la-regex__fx-cell2, .la-regex.la-on .la-regex__fx-cell2 { animation: la-regex-second 1.1s both; }
.la-regex:hover .la-regex__fx-cell3, .la-regex.la-on .la-regex__fx-cell3 { animation: la-regex-third 1.1s both; }
@keyframes la-regex-click {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  30%, 36% { transform: translateY(-.5px) rotate(60deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50%, 66% { transform: translateY(-1px) rotate(150deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: rotate(180deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-regex-second {
  0%, 21.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: translateX(3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29%, 74% { opacity: 1; transform: translateX(6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  80% { opacity: 1; transform: translateX(3px); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-regex-third {
  0%, 41.9% { opacity: 0; transform: translateX(6px); animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: translateX(9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  49%, 67% { opacity: 1; transform: translateX(12px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  74% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: translateX(6px); }
}
@media (prefers-reduced-motion: reduce) { .la-regex .la-regex__star, .la-regex .la-regex__fx-cell2, .la-regex .la-regex__fx-cell3 { animation: none !important; } }
`

export function RegexIcon({ size = 24, animate, className, ...props }: RegexIconProps) {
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
      className={`la-regex${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-regex__star">
        <path d="M17 3v10" />
        <path d="m12.67 5.5 8.66 5" />
        <path d="m12.67 10.5 8.66-5" />
      </g>
      <path d="M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z" />
      <path className="la-regex__fx-cell2" d="M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z" />
      <path className="la-regex__fx-cell3" d="M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z" />
    </svg>
  )
}

export default RegexIcon
