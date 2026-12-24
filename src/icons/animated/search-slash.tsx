import { type SVGProps, useId } from 'react'

export interface SearchSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing here but a tumbleweed: the slash is wiped off the glass, and all there is to see through it is an empty
// plain, and a tumbleweed that comes bouncing in from the left, across, and out on the right; so the slash strikes
// back over it: nothing.
const css = `
.la-search-slash .la-search-slash__roll { transform-box: view-box; transform-origin: 0px 0px; }
.la-search-slash .la-search-slash__fx-plain, .la-search-slash .la-search-slash__fx-weed { opacity: 0; }
.la-search-slash:hover .la-search-slash__lens, .la-search-slash.la-on .la-search-slash__lens { animation: la-search-slash-lens 1.22s both; }
.la-search-slash:hover .la-search-slash__slash, .la-search-slash.la-on .la-search-slash__slash { animation: la-search-slash-slash 1.22s both; }
.la-search-slash:hover .la-search-slash__fx-plain, .la-search-slash.la-on .la-search-slash__fx-plain { animation: la-search-slash-show-plain 1.22s both; }
.la-search-slash:hover .la-search-slash__weed, .la-search-slash.la-on .la-search-slash__weed { animation: la-search-slash-weed 1.22s both; }
.la-search-slash:hover .la-search-slash__fx-weed, .la-search-slash.la-on .la-search-slash__fx-weed { animation: la-search-slash-show-weed 1.22s both; }
.la-search-slash:hover .la-search-slash__hop, .la-search-slash.la-on .la-search-slash__hop { animation: la-search-slash-hop 1.22s both; }
.la-search-slash:hover .la-search-slash__roll, .la-search-slash.la-on .la-search-slash__roll { animation: la-search-slash-roll 1.22s both; }
@keyframes la-search-slash-lens {
  0% { transform: none; animation-timing-function: linear; }
  83.607% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.885% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.721%, 100% { transform: none; }
}
@keyframes la-search-slash-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  10.656% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  10.738% { opacity: 0; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  77.869% { opacity: 1; stroke-dasharray: .1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.426%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-search-slash-show-plain {
  0% { opacity: 0; stroke-dasharray: .05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9.016% { opacity: 1; stroke-dasharray: .05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.311% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.213% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.869% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  77.951%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -1.02; }
}
@keyframes la-search-slash-weed {
  0% { transform: translateX(-3px); animation-timing-function: linear; }
  12.295% { transform: translateX(-3px); animation-timing-function: linear; }
  74.59% { transform: translateX(25px); animation-timing-function: steps(1, end); }
  74.672%, 100% { transform: none; }
}
@keyframes la-search-slash-show-weed {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.295% { opacity: 1; animation-timing-function: steps(1, end); }
  74.59%, 100% { opacity: 0; }
}
@keyframes la-search-slash-hop {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.295% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.77% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.246% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.721% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.377% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.033% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.59% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  74.672%, 100% { transform: none; }
}
@keyframes la-search-slash-roll {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.295% { transform: none; animation-timing-function: linear; }
  74.59% { transform: rotate(620deg); animation-timing-function: steps(1, end); }
  74.672%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-slash .la-search-slash__lens, .la-search-slash .la-search-slash__slash, .la-search-slash .la-search-slash__fx-plain, .la-search-slash .la-search-slash__weed, .la-search-slash .la-search-slash__fx-weed, .la-search-slash .la-search-slash__hop, .la-search-slash .la-search-slash__roll { animation: none !important; } }
`

export function SearchSlashIcon({ size = 24, animate, className, ...props }: SearchSlashIconProps) {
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
      className={`la-search-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-slash-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
      </defs>
      <g className="la-search-slash__lens">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
      <g clipPath={`url(#la-search-slash-glass-${uid})`}>
        <path className="la-search-slash__fx-plain" pathLength={1} strokeWidth={1.7} d="M4 15.7h14" />
        <g className="la-search-slash__weed">
          <g className="la-search-slash__hop">
            <g transform="translate(0 11.7)">
              <g className="la-search-slash__roll" strokeWidth={1.1}>
                <circle className="la-search-slash__fx-weed" r="3.1" />
                <path className="la-search-slash__fx-weed" d="M-2.7-1.6C-.6-2 1.6-.6 2.2 2.2M-3 .8C-1-.5.9-.3 1 2.9M-.5-3C-1.3-.9.9 1 3 .8" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <path className="la-search-slash__slash" pathLength={1} d="m13.5 8.5-5 5" />
    </svg>
  )
}

export default SearchSlashIcon
