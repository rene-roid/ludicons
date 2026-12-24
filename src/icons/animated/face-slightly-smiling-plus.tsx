import type { SVGProps } from 'react'

export interface FaceSlightlySmilingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a reaction: every press on the plus gives the face another one to choose from: gasping in surprise, winking with its
// tongue out, laughing with its eyes shut. The last press goes back to the nice little smile.
const css = `
.la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-wow, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-cheeky, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-haha { opacity: 0; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__plus, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__plus { animation: la-face-slightly-smiling-plus-plus 1.25s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__face, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__face { animation: la-face-slightly-smiling-plus-face 1.25s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__smile, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__smile { animation: la-face-slightly-smiling-plus-smile 1.25s steps(1, end) both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__fx-wow, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__fx-wow { animation: la-face-slightly-smiling-plus-fx-wow 1.25s steps(1, end) both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__fx-cheeky, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__fx-cheeky { animation: la-face-slightly-smiling-plus-fx-cheeky 1.25s steps(1, end) both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__fx-haha, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__fx-haha { animation: la-face-slightly-smiling-plus-fx-haha 1.25s steps(1, end) both; }
@keyframes la-face-slightly-smiling-plus-plus {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.4% { transform: scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  28% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6% { transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  49.6% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6% { transform: scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.2% { transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  71.2% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.2% { transform: scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.8%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-face-slightly-smiling-plus-face {
  0% { transform: none; animation-timing-function: steps(1, end); }
  10.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.6% { transform: none; animation-timing-function: steps(1, end); }
  53.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { transform: none; animation-timing-function: steps(1, end); }
  75.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.2% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8%, 100% { transform: none; }
}
@keyframes la-face-slightly-smiling-plus-smile {
  0% { opacity: 1; }
  10.4% { opacity: 0; }
  75.2%, 100% { opacity: 1; }
}
@keyframes la-face-slightly-smiling-plus-fx-wow {
  0% { opacity: 0; }
  10.4% { opacity: 1; }
  32%, 100% { opacity: 0; }
}
@keyframes la-face-slightly-smiling-plus-fx-cheeky {
  0% { opacity: 0; }
  32% { opacity: 1; }
  53.6%, 100% { opacity: 0; }
}
@keyframes la-face-slightly-smiling-plus-fx-haha {
  0% { opacity: 0; }
  53.6% { opacity: 1; }
  75.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__plus, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__face, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__smile, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-wow, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-cheeky, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-haha { animation: none !important; } }
`

export function FaceSlightlySmilingPlusIcon({ size = 24, animate, className, ...props }: FaceSlightlySmilingPlusIconProps) {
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
      className={`la-face-slightly-smiling-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.267 2.08a10 10 0 1 0 8.653 8.653" />
      <g className="la-face-slightly-smiling-plus__face">
        <g className="la-face-slightly-smiling-plus__smile">
          <path d="M15 10V9" />
          <path d="M16.472 15a6 6 0 0 1-8.943 0" />
          <path d="M9 10V9" />
        </g>
        <g className="la-face-slightly-smiling-plus__fx-wow" fill="currentColor" stroke="none">
          <circle className="la-face-slightly-smiling-plus__fx-wow-art" cx="8.4" cy="9.4" r="1.7" />
          <circle className="la-face-slightly-smiling-plus__fx-wow-art" cx="15.6" cy="9.4" r="1.7" />
          <ellipse className="la-face-slightly-smiling-plus__fx-wow-art" cx="12" cy="16" rx="2.5" ry="3" />
        </g>
        <g className="la-face-slightly-smiling-plus__fx-cheeky">
          <path className="la-face-slightly-smiling-plus__fx-cheeky-art" d="M8.5 10V9M16.6 7.8l-2.8 1.8 2.8 1.8M7.6 14.2h8.8" />
          <path className="la-face-slightly-smiling-plus__fx-cheeky-art" fill="currentColor" strokeWidth={1} d="M11.4 14.5h4v2.6a2 2 0 0 1-4 0z" />
        </g>
        <g className="la-face-slightly-smiling-plus__fx-haha">
          <path className="la-face-slightly-smiling-plus__fx-haha-art" d="M6.7 10.2q1.7-3.2 3.4 0M13.9 10.2q1.7-3.2 3.4 0" />
          <path className="la-face-slightly-smiling-plus__fx-haha-art" fill="currentColor" strokeWidth={1.2} d="M7 13.7h10c0 3.4-2.2 5.2-5 5.2s-5-1.8-5-5.2z" />
        </g>
      </g>
      <g className="la-face-slightly-smiling-plus__plus">
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </g>
    </svg>
  )
}

export default FaceSlightlySmilingPlusIcon
