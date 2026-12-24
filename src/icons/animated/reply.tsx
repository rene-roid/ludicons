import type { SVGProps } from 'react'

export interface ReplyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Re: a letter comes flying in and knocks the arrow back round its own bend; the arrow takes a moment, then shoots back round the
// corner, hits the letter and returns it to sender, and eases home. (forward's arrow, the other way about.)
const css = `
.la-reply { overflow: visible; }
.la-reply .la-reply__fx-head { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-reply .la-reply__fx-line { opacity: 0; }
.la-reply .la-reply__fx-mail { opacity: 0; transform-box: view-box; transform-origin: 8.2px 12px; }
.la-reply:hover .la-reply__arrow, .la-reply.la-on .la-reply__arrow { animation: la-reply-swap 1.15s steps(1, end) both; }
.la-reply:hover .la-reply__fx-line, .la-reply.la-on .la-reply__fx-line { animation: la-reply-on 1.15s steps(1, end) both, la-reply-trail 1.15s both; }
.la-reply:hover .la-reply__fx-head, .la-reply.la-on .la-reply__fx-head { animation: la-reply-on 1.15s steps(1, end) both, la-reply-ride 1.15s both; }
.la-reply:hover .la-reply__fx-head-tip, .la-reply.la-on .la-reply__fx-head-tip { animation: la-reply-arms 1.15s both; }
.la-reply:hover .la-reply__fx-mail, .la-reply.la-on .la-reply__fx-mail { animation: la-reply-mail 1.15s both; }
@keyframes la-reply-swap {
  0% { opacity: 1; }
  12.17% { opacity: 0; }
  97.39%, 100% { opacity: 1; }
}
@keyframes la-reply-on {
  0% { opacity: 0; }
  12.17% { opacity: 1; }
  97.39%, 100% { opacity: 0; }
}
@keyframes la-reply-trail {
  0% { stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.04% { stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  14.96% { stroke-dasharray: 17.62 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.96% { stroke-dasharray: 14.61 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.7% { stroke-dasharray: 12.08 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  20.43% { stroke-dasharray: 9.89 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.17% { stroke-dasharray: 8.17 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  24.35% { stroke-dasharray: 6.63 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  26.96% { stroke-dasharray: 5.47 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  30% { stroke-dasharray: 4.79 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  33.04% { stroke-dasharray: 4.6 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.7% { stroke-dasharray: 4.1 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  51.3% { stroke-dasharray: 5 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  53.22% { stroke-dasharray: 6.41 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  54.78% { stroke-dasharray: 8.21 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.09% { stroke-dasharray: 10.25 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  57.22% { stroke-dasharray: 12.33 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  58.43% { stroke-dasharray: 14.62 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  60% { stroke-dasharray: 17.19 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.17% { stroke-dasharray: 19.67 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  64.78% { stroke-dasharray: 20.38 60; stroke-dashoffset: -0.9; animation-timing-function: linear; }
  68.7% { stroke-dasharray: 20.45 60; stroke-dashoffset: -1.53; animation-timing-function: linear; }
  73.91% { stroke-dasharray: 20.45 60; stroke-dashoffset: -1.53; animation-timing-function: linear; }
  80.87% { stroke-dasharray: 20.37 60; stroke-dashoffset: -0.78; animation-timing-function: linear; }
  87.83% { stroke-dasharray: 20.3 60; stroke-dashoffset: -0.16; animation-timing-function: linear; }
  96.52% { stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { stroke-dasharray: 20.28 60; stroke-dashoffset: 0; animation-timing-function: linear; }
}
@keyframes la-reply-ride {
  0% { transform: translate(4px, 12px) rotate(0deg); animation-timing-function: linear; }
  13.04% { transform: translate(4px, 12px) rotate(0deg); animation-timing-function: linear; }
  14.96% { transform: translate(6.66px, 12px) rotate(0deg); animation-timing-function: linear; }
  16.96% { transform: translate(9.67px, 12px) rotate(0deg); animation-timing-function: linear; }
  18.7% { transform: translate(12.21px, 12px) rotate(0deg); animation-timing-function: linear; }
  20.43% { transform: translate(14.39px, 12px) rotate(7.83deg); animation-timing-function: linear; }
  22.17% { transform: translate(16.11px, 12px) rotate(27.37deg); animation-timing-function: linear; }
  24.35% { transform: translate(17.61px, 12.34px) rotate(49.49deg); animation-timing-function: linear; }
  26.96% { transform: translate(18.59px, 12.95px) rotate(66.05deg); animation-timing-function: linear; }
  30% { transform: translate(19.07px, 13.43px) rotate(74.55deg); animation-timing-function: linear; }
  33.04% { transform: translate(19.18px, 13.58px) rotate(76.59deg); animation-timing-function: linear; }
  48.7% { transform: translate(19.46px, 14px) rotate(81.26deg); animation-timing-function: linear; }
  51.3% { transform: translate(18.92px, 13.27px) rotate(72.07deg); animation-timing-function: linear; }
  53.22% { transform: translate(17.81px, 12.43px) rotate(52.67deg); animation-timing-function: linear; }
  54.78% { transform: translate(16.07px, 12px) rotate(26.76deg); animation-timing-function: linear; }
  56.09% { transform: translate(14.03px, 12px) rotate(5.28deg); animation-timing-function: linear; }
  57.22% { transform: translate(11.96px, 12px) rotate(0deg); animation-timing-function: linear; }
  58.43% { transform: translate(9.66px, 12px) rotate(0deg); animation-timing-function: linear; }
  60% { transform: translate(7.09px, 12px) rotate(0deg); animation-timing-function: linear; }
  62.17% { transform: translate(4.61px, 12px) rotate(0deg); animation-timing-function: linear; }
  64.78% { transform: translate(3px, 12px) rotate(0deg); animation-timing-function: linear; }
  68.7% { transform: translate(2.3px, 12px) rotate(0deg); animation-timing-function: linear; }
  73.91% { transform: translate(2.3px, 12px) rotate(0deg); animation-timing-function: linear; }
  80.87% { transform: translate(3.13px, 12px) rotate(0deg); animation-timing-function: linear; }
  87.83% { transform: translate(3.82px, 12px) rotate(0deg); animation-timing-function: linear; }
  96.52% { transform: translate(4px, 12px) rotate(0deg); animation-timing-function: linear; }
  100% { transform: translate(4px, 12px) rotate(0deg); animation-timing-function: linear; }
}
@keyframes la-reply-arms {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.04% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  14.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.7% { stroke-dasharray: 0.95 2; stroke-dashoffset: -0.05; animation-timing-function: linear; }
  20.43% { stroke-dasharray: 0.72 2; stroke-dashoffset: -0.16; animation-timing-function: linear; }
  22.17% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  24.35% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  26.96% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  30% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  33.04% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  48.7% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  51.3% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  53.22% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  54.78% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  56.09% { stroke-dasharray: 0.76 2; stroke-dashoffset: -0.14; animation-timing-function: linear; }
  57.22% { stroke-dasharray: 0.98 2; stroke-dashoffset: -0.03; animation-timing-function: linear; }
  58.43% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  60% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.17% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  64.78% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.7% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  73.91% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80.87% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  87.83% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  96.52% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
}
@keyframes la-reply-mail {
  0% { opacity: 0; transform: translate(-19px, -6px) rotate(-14deg) scale(.3); animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; transform: translate(-19px, -6px) rotate(-14deg) scale(.3); animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  13.04% { opacity: 1; transform: translate(-10.5px, 0); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  28.7%, 56.96% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  74.78% { opacity: 1; transform: translate(-17px, -5px) rotate(-12deg) scale(.55); animation-timing-function: linear; }
  81.74% { opacity: 1; transform: translate(-21px, -7px) rotate(-16deg) scale(.2); animation-timing-function: steps(1, end); }
  81.83%, 100% { opacity: 0; transform: translate(-21px, -7px) rotate(-16deg) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-reply .la-reply__arrow, .la-reply .la-reply__fx-line, .la-reply .la-reply__fx-head, .la-reply .la-reply__fx-head-tip, .la-reply .la-reply__fx-mail { animation: none !important; } }
`

export function ReplyIcon({ size = 24, animate, className, ...props }: ReplyIconProps) {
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
      className={`la-reply${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-reply__arrow">
        <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
        <path d="m9 17-5-5 5-5" />
      </g>
      <path className="la-reply__fx-line" d="M20 18v-2a4 4 0 0 0-4-4H1" />
      <g className="la-reply__fx-head">
        <path className="la-reply__fx-head-tip" pathLength={1} d="M5-5 0 0l5 5" />
      </g>
      <g className="la-reply__fx-mail">
        <rect className="la-reply__fx-mail-paper" x="2.9" y="8" width="10.6" height="8" rx="1.5" />
        <path className="la-reply__fx-mail-flap" d="m3.4 9.2 4.8 3.6 4.8-3.6" />
      </g>
    </svg>
  )
}

export default ReplyIcon
