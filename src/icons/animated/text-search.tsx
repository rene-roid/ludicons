import { useId, type SVGProps } from 'react'

export interface TextSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting through the text: the magnifier runs up to the first line, back along it, down over the starts of the other
// two and home again; the lines are hidden where the glass passes over them.
const css = `
.la-text-search:hover .la-text-search__lens, .la-text-search.la-on .la-text-search__lens { animation: la-text-search-lens 1.15s both; }
@keyframes la-text-search-lens {
  0% { transform: none; animation-timing-function: linear; }
  4% { transform: translate(0.008px, -0.162px); animation-timing-function: linear; }
  8% { transform: translate(0.033px, -0.667px); animation-timing-function: linear; }
  12% { transform: translate(0.077px, -1.541px); animation-timing-function: linear; }
  16% { transform: translate(0.14px, -2.805px); animation-timing-function: linear; }
  20% { transform: translate(0.224px, -4.475px); animation-timing-function: linear; }
  24% { transform: translate(0.328px, -6.551px); animation-timing-function: linear; }
  28% { transform: translate(0.089px, -8.97px); animation-timing-function: linear; }
  32% { transform: translate(-2.359px, -10px); animation-timing-function: linear; }
  36% { transform: translate(-5.438px, -10px); animation-timing-function: linear; }
  40% { transform: translate(-8.693px, -10px); animation-timing-function: linear; }
  44% { transform: translate(-11.278px, -8.399px); animation-timing-function: linear; }
  48% { transform: translate(-11.4px, -5.141px); animation-timing-function: linear; }
  52% { transform: translate(-11.4px, -2.02px); animation-timing-function: linear; }
  56% { transform: translate(-11.392px, 0.876px); animation-timing-function: linear; }
  60% { transform: translate(-9.884px, 2.645px); animation-timing-function: linear; }
  64% { transform: translate(-7.634px, 2.143px); animation-timing-function: linear; }
  68% { transform: translate(-5.713px, 1.604px); animation-timing-function: linear; }
  72% { transform: translate(-4.096px, 1.15px); animation-timing-function: linear; }
  76% { transform: translate(-2.773px, 0.778px); animation-timing-function: linear; }
  80% { transform: translate(-1.729px, 0.485px); animation-timing-function: linear; }
  84% { transform: translate(-0.947px, 0.266px); animation-timing-function: linear; }
  88% { transform: translate(-0.41px, 0.115px); animation-timing-function: linear; }
  92% { transform: translate(-0.1px, 0.028px); animation-timing-function: linear; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-search .la-text-search__lens { animation: none !important; } }
`

export function TextSearchIcon({ size = 24, animate, className, ...props }: TextSearchIconProps) {
  const id = `la-text-search-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-text-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-text-search__lens" stroke="#000" strokeWidth={4.2}>
            <circle cx="17" cy="15" r="3" fill="#000" />
            <path d="m21 19-1.9-1.9" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <path d="M21 5H3" />
        <path d="M10 12H3" />
        <path d="M10 19H3" />
      </g>
      <g className="la-text-search__lens">
        <circle cx="17" cy="15" r="3" />
        <path d="m21 19-1.9-1.9" />
      </g>
    </svg>
  )
}

export default TextSearchIcon
