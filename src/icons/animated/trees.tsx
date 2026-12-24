import { type SVGProps, useId } from 'react'

export interface TreesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who is there? Night falls and the wood goes black; a pair of eyes opens in one tree, then another pair in the
// other. They glance across at each other, blink, and shut again as it gets light.
const css = `
.la-trees .la-trees__fx-dark-1 { opacity: 0; }
.la-trees .la-trees__fx-dark-2 { opacity: 0; }
.la-trees .la-trees__fx-eyes-1 { opacity: 0; transform-box: view-box; transform-origin: 7px 11.8px; }
.la-trees .la-trees__fx-eyes-2 { opacity: 0; transform-box: view-box; transform-origin: 16.8px 15.3px; }
.la-trees:hover .la-trees__fx-dark-1, .la-trees.la-on .la-trees__fx-dark-1 { animation: la-trees-fx-dark-1 1.32s both; }
.la-trees:hover .la-trees__fx-dark-2, .la-trees.la-on .la-trees__fx-dark-2 { animation: la-trees-fx-dark-2 1.32s both; }
.la-trees:hover .la-trees__fx-eyes-1, .la-trees.la-on .la-trees__fx-eyes-1 { animation: la-trees-fx-eyes-1 1.32s both; }
.la-trees:hover .la-trees__fx-eyes-2, .la-trees.la-on .la-trees__fx-eyes-2 { animation: la-trees-fx-eyes-2 1.32s both; }
@keyframes la-trees-fx-dark-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.79% { opacity: 1; animation-timing-function: steps(1, end); }
  86.36% { opacity: 1; animation-timing-function: ease-out; }
  96.97% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-trees-fx-dark-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  86.36% { opacity: 1; animation-timing-function: ease-out; }
  96.97% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-trees-fx-eyes-1 {
  0% { opacity: 0; transform: scale(1, .1); animation-timing-function: steps(1, end); }
  17.42% { opacity: 1; transform: scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  37.88% { opacity: 1; transform: translate(-0.6px, 0px) scale(1, .12); animation-timing-function: steps(1, end); }
  43.18% { opacity: 1; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  48.48% { opacity: 1; transform: translate(0.9px, 0px); animation-timing-function: steps(1, end); }
  65.15% { opacity: 1; transform: translate(0.9px, 0px) scale(1, .12); animation-timing-function: steps(1, end); }
  70.45% { opacity: 1; transform: translate(0.9px, 0px); animation-timing-function: steps(1, end); }
  76.52% { opacity: 1; transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { opacity: 1; transform: translate(0.9px, 0px) scale(1, .1); animation-timing-function: steps(1, end); }
  81.89% { opacity: 0; transform: scale(1, .1); }
  100% { opacity: 0; transform: scale(1, .1); }
}
@keyframes la-trees-fx-eyes-2 {
  0% { opacity: 0; transform: scale(1, .1); animation-timing-function: steps(1, end); }
  32.58% { opacity: 1; transform: scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.15% { opacity: 1; transform: translate(0.6px, 0px); animation-timing-function: steps(1, end); }
  53.03% { opacity: 1; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  70.45% { opacity: 1; transform: translate(-0.6px, 0px) scale(1, .12); animation-timing-function: steps(1, end); }
  75.76% { opacity: 1; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  78.79% { opacity: 1; transform: translate(-0.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.09% { opacity: 1; transform: translate(-0.6px, 0px) scale(1, .1); animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; transform: scale(1, .1); }
  100% { opacity: 0; transform: scale(1, .1); }
}
@media (prefers-reduced-motion: reduce) { .la-trees .la-trees__fx-dark-1, .la-trees .la-trees__fx-dark-2, .la-trees .la-trees__fx-eyes-1, .la-trees .la-trees__fx-eyes-2 { animation: none !important; } }
`

export function TreesIcon({ size = 24, animate, className, ...props }: TreesIconProps) {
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
      className={`la-trees${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-trees-eyes-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g className="la-trees__fx-eyes-1" fill="#000" stroke="none">
            <ellipse cx="5.3" cy="11.8" rx="1.2" ry="1.5" />
            <ellipse cx="8.6" cy="11.8" rx="1.2" ry="1.5" />
          </g>
          <g className="la-trees__fx-eyes-2" fill="#000" stroke="none">
            <ellipse cx="15.4" cy="15.3" rx="1.1" ry="1.4" />
            <ellipse cx="18.3" cy="15.3" rx="1.1" ry="1.4" />
          </g>
        </mask>
      </defs>
      <path d="M7 16v6" />
      <path d="M13 19v3" />
      <g mask={`url(#la-trees-eyes-${uid})`}>
        <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" />
        <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />
        <path className="la-trees__fx-dark-1" fill="currentColor" stroke="none" d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" />
        <path className="la-trees__fx-dark-2" fill="currentColor" stroke="none" d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5-.8 2.5Q12.6 8.5 13 10.4 14.3 13 13.3 15.5 12.8 17.2 11.2 18z" />
      </g>
    </svg>
  )
}

export default TreesIcon
