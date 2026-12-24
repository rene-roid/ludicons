import { useId, type SVGProps } from 'react'

export interface TagPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On sale: a slash is struck across the price tag and a dot lands on either side of it, a percent sign; the tag flashes
// solid with the % left in paper, and it is wiped clean again.
const css = `
.la-tag-playful .la-tag-playful__fx-slash, .la-tag-playful .la-tag-playful__fx-dot-a, .la-tag-playful .la-tag-playful__fx-dot-b, .la-tag-playful .la-tag-playful__fx-solid { opacity: 0; }
.la-tag-playful .la-tag-playful__fx-dot-a { transform-box: view-box; transform-origin: 10.4px 10.4px; }
.la-tag-playful .la-tag-playful__fx-dot-b { transform-box: view-box; transform-origin: 14.9px 14.9px; }
.la-tag-playful:hover .la-tag-playful__hole, .la-tag-playful.la-on .la-tag-playful__hole { animation: la-tag-playful-hide 1.15s both; }
.la-tag-playful:hover .la-tag-playful__mark, .la-tag-playful.la-on .la-tag-playful__mark { animation: la-tag-playful-hide 1.15s both; }
.la-tag-playful:hover .la-tag-playful__tag, .la-tag-playful.la-on .la-tag-playful__tag { animation: la-tag-playful-knock 1.15s both; }
.la-tag-playful:hover .la-tag-playful__fx-slash, .la-tag-playful.la-on .la-tag-playful__fx-slash { animation: la-tag-playful-strike 1.15s both; }
.la-tag-playful:hover .la-tag-playful__fx-dot-a, .la-tag-playful.la-on .la-tag-playful__fx-dot-a { animation: la-tag-playful-dot-a 1.15s both; }
.la-tag-playful:hover .la-tag-playful__fx-dot-b, .la-tag-playful.la-on .la-tag-playful__fx-dot-b { animation: la-tag-playful-dot-b 1.15s both; }
.la-tag-playful:hover .la-tag-playful__fx-solid, .la-tag-playful.la-on .la-tag-playful__fx-solid { animation: la-tag-playful-flash 1.15s both; }
@keyframes la-tag-playful-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 1; }
}
@keyframes la-tag-playful-knock {
  0%, 38% { transform: none; animation-timing-function: ease-out; }
  43%, 48% { transform: translate(.8px, .8px); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@keyframes la-tag-playful-strike {
  0%, 7.9% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19%, 74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; }
}
@keyframes la-tag-playful-dot-a {
  0%, 19.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-tag-playful-dot-b {
  0%, 28.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  29% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-tag-playful-flash {
  0%, 39.9% { opacity: 0; animation-timing-function: steps(1, end); }
  40%, 63.9% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-playful .la-tag-playful__hole, .la-tag-playful .la-tag-playful__mark, .la-tag-playful .la-tag-playful__tag, .la-tag-playful .la-tag-playful__fx-slash, .la-tag-playful .la-tag-playful__fx-dot-a, .la-tag-playful .la-tag-playful__fx-dot-b, .la-tag-playful .la-tag-playful__fx-solid { animation: none !important; } }
`

export function TagPlayfulIcon({ size = 24, animate, className, ...props }: TagPlayfulIconProps) {
  const id = `la-tag-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tag-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-price`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="7.5" cy="7.5" r="1.4" fill="#000" stroke="none" />
          <path stroke="#000" d="m15.6 9.6-6 6" />
          <circle cx="10.4" cy="10.4" r="1.3" fill="#000" stroke="none" />
          <circle cx="14.9" cy="14.9" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-tag-playful__tag">
        <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        <circle className="la-tag-playful__hole" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <g className="la-tag-playful__mark">
          <path className="la-tag-playful__fx-slash" pathLength={1} d="m15.6 9.6-6 6" />
          <circle className="la-tag-playful__fx-dot-a" cx="10.4" cy="10.4" r="1.3" fill="currentColor" stroke="none" />
          <circle className="la-tag-playful__fx-dot-b" cx="14.9" cy="14.9" r="1.3" fill="currentColor" stroke="none" />
        </g>
        <g mask={`url(#${id}-price)`}>
          <path className="la-tag-playful__fx-solid" fill="currentColor" d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        </g>
      </g>
    </svg>
  )
}

export default TagPlayfulIcon
