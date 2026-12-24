import { useId, type SVGProps } from 'react'

export interface JapaneseYenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shodo: the sign is wiped back to its first touch and a fat ink brush comes down and writes it afresh in five bold strokes, pressing
// the ink on thick where it lands and letting it dry to a fine line: down, up, the stem, and the two bars.
const css = `
.la-japanese-yen { overflow: visible; }
.la-japanese-yen .la-japanese-yen__fx-brush { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-japanese-yen:hover .la-japanese-yen__vee, .la-japanese-yen.la-on .la-japanese-yen__vee { animation: la-japanese-yen-vee 1.2s both; }
.la-japanese-yen:hover .la-japanese-yen__stem, .la-japanese-yen.la-on .la-japanese-yen__stem { animation: la-japanese-yen-stem 1.2s both; }
.la-japanese-yen:hover .la-japanese-yen__bar1, .la-japanese-yen.la-on .la-japanese-yen__bar1 { animation: la-japanese-yen-bar1 1.2s both; }
.la-japanese-yen:hover .la-japanese-yen__bar2, .la-japanese-yen.la-on .la-japanese-yen__bar2 { animation: la-japanese-yen-bar2 1.2s both; }
.la-japanese-yen:hover .la-japanese-yen__fx-brush, .la-japanese-yen.la-on .la-japanese-yen__fx-brush { animation: la-japanese-yen-fx-brush 1.2s both; }
@keyframes la-japanese-yen-vee {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { opacity: 1; stroke-width: 2.9px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: linear; }
  26.67% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: linear; }
  28.75% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: linear; }
  38.33% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-stem {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  9.5% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.985; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.17%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-bar1 {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  9.5% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  60.42% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.985; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.08% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.25%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-bar2 {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.67% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.985; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { opacity: 1; stroke-width: 2.6px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-fx-brush {
  0% { opacity: 0; transform: translate(7px, -1px) scale(0.6); animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: translate(10px, 1px) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { opacity: 1; transform: translate(7.4px, 5.9px); animation-timing-function: linear; }
  19.17% { opacity: 1; transform: translate(7.4px, 5.9px); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: linear; }
  28.75% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: linear; }
  38.33% { opacity: 1; transform: translate(18px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; transform: translate(12px, 20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.58% { opacity: 1; transform: translate(8px, 13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.42% { opacity: 1; transform: translate(8px, 13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.08% { opacity: 1; transform: translate(16px, 13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { opacity: 1; transform: translate(8px, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { opacity: 1; transform: translate(8px, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { opacity: 1; transform: translate(16px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.5% { opacity: 1; transform: translate(19px, 12px) scale(0.6); animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: translate(19px, 12px) scale(0.6); }
}
@media (prefers-reduced-motion: reduce) { .la-japanese-yen .la-japanese-yen__vee, .la-japanese-yen .la-japanese-yen__stem, .la-japanese-yen .la-japanese-yen__bar1, .la-japanese-yen .la-japanese-yen__bar2, .la-japanese-yen .la-japanese-yen__fx-brush { animation: none !important; } }
`

export function JapaneseYenIcon({ size = 24, animate, className, ...props }: JapaneseYenIconProps) {
  const id = `la-japanese-yen-${useId().replace(/\W/g, '')}`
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
      className={`la-japanese-yen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-japanese-yen__fx-brush" fill="#000" stroke="#000" strokeWidth={1.8} d="m1.7-1.6 2.6-4L10.6-12l1.4 1.4-6.4 6.3z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-japanese-yen__stem" pathLength={1} d="M12 12v8" />
        <path className="la-japanese-yen__vee" pathLength={1} d="m6 4 6 8 6-8" />
        <path className="la-japanese-yen__bar1" pathLength={1} d="M8 13h8" />
        <path className="la-japanese-yen__bar2" pathLength={1} d="M8 17h8" />
      </g>
      <path className="la-japanese-yen__fx-brush" fill="currentColor" stroke="none" d="M0 0C-.1-2.4.8-4.4 2.6-5.6l3 3C4.4-.8 2.4.1 0 0zM3.5-6.2l1.3-1.1L10.7-12.4l1.7 1.7L7.3-4.8 6.2-3.5z" />
    </svg>
  )
}

export default JapaneseYenIcon
