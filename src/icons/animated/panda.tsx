import { useId, type SVGProps } from 'react'

export interface PandaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bamboo time: the panda lifts its chin, a bamboo stalk with a leaf comes in from the side, and it munches it down
// bite by bite, stalk first and the leaf last, until it is all gone.
const css = `
.la-panda { overflow: visible; }
.la-panda .la-panda__fx-bamboo, .la-panda .la-panda__fx-cut { opacity: 0; }
.la-panda:hover .la-panda__fx-bamboo, .la-panda.la-on .la-panda__fx-bamboo,
.la-panda:hover .la-panda__fx-cut, .la-panda.la-on .la-panda__fx-cut { animation: la-panda-fx-bamboo 1.2s both; }
.la-panda:hover .la-panda__fx-bamboo-stalk, .la-panda.la-on .la-panda__fx-bamboo-stalk,
.la-panda:hover .la-panda__fx-cut-stalk, .la-panda.la-on .la-panda__fx-cut-stalk { animation: la-panda-fx-bamboo-stalk 1.2s both; }
.la-panda:hover .la-panda__face, .la-panda.la-on .la-panda__face { animation: la-panda-face 1.2s both; }
@keyframes la-panda-fx-bamboo {
  0% { opacity: 0; transform: translate(7px, 1px); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translate(7px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { opacity: 1; transform: none; }
  64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-panda-fx-bamboo-stalk {
  0% { transform: translateX(0); }
  28% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34% { transform: translateX(-3.4px); }
  43% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49% { transform: translateX(-6.8px); }
  58% { transform: translateX(-6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: translateX(-10.899999999999999px); }
  100% { transform: translateX(-10.9px); }
}
@keyframes la-panda-face {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(-2.4px); }
  24% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translateY(-2.4px); }
  39% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { transform: translateY(-2.4px); }
  54% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: translateY(-2.4px); }
  74% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panda .la-panda__fx-bamboo, .la-panda .la-panda__fx-cut, .la-panda .la-panda__fx-bamboo-stalk, .la-panda .la-panda__fx-cut-stalk, .la-panda .la-panda__face { animation: none !important; } }
`

export function PandaIcon({ size = 24, animate, className, ...props }: PandaIconProps) {
  const id = `la-panda-${useId().replace(/\W/g, '')}`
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
      className={`la-panda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <path fill="#fff" stroke="none" d="M-4-4h32v32h-32z" />
          <g transform="rotate(-10 13 18.5)">
            <g className="la-panda__fx-cut">
              <g clipPath={`url(#${id}-m)`}>
                <path className="la-panda__fx-cut-stalk" d="M13 17.6h2.7v2.9H13zM16.4 17.6h2.7v2.9h-2.7zM19.6 20.3c-.3-2.8 1-4.7 4-5.3.4 3.1-.9 5-4 5.3z" fill="#000" stroke="#000" strokeWidth={2} />
              </g>
            </g>
          </g>
        </mask>
        <clipPath id={`${id}-m`}>
          <path d="M13 8h20v15H13z" />
        </clipPath>
      </defs>
      <path d="M17.902 6.599a8 8 0 0 0-.5-.5" />
      <path d="M6.099 6.599a8 8 0 0 1 .5-.5" />
      <path mask={`url(#${id})`} d="M2 14.5C2 19.47 6.48 22 12 22s10-2.53 10-7.5a10 10 0 0 0-1.3-4.83 4.5 4.5 0 1 0-7.05-5.5 8 8 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5A10 10 0 0 0 2 14.5" />
      <g className="la-panda__face">
        <path d="m15 12 2 2" />
        <path d="m9 12-2 2" />
        <path d="M11.25 17.25h1.5L12 18z" />
      </g>
      <g transform="rotate(-10 13 18.5)">
        <g className="la-panda__fx-bamboo">
          <g clipPath={`url(#${id}-m)`}>
            <path className="la-panda__fx-bamboo-stalk" fill="currentColor" stroke="none" d="M13 17.6h2.7v2.9H13zM16.4 17.6h2.7v2.9h-2.7zM19.6 20.3c-.3-2.8 1-4.7 4-5.3.4 3.1-.9 5-4 5.3z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PandaIcon
