import type { SVGProps } from 'react'

export interface ReplyAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Re: everyone. As in reply, a letter comes flying in and knocks both arrowheads back round the bend; after a moment they shoot back
// round the corner, and where they hit the letter it bursts into three copies that fan out, one to each recipient.
const css = `
.la-reply-all { overflow: visible; }
.la-reply-all .la-reply-all__fx-head, .la-reply-all .la-reply-all__fx-head-a, .la-reply-all .la-reply-all__fx-head-b { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-reply-all .la-reply-all__fx-line { opacity: 0; }
.la-reply-all .la-reply-all__fx-mail { opacity: 0; transform-box: view-box; transform-origin: 8.2px 12px; }
.la-reply-all .la-reply-all__fx-to, .la-reply-all .la-reply-all__fx-to-1, .la-reply-all .la-reply-all__fx-to-2, .la-reply-all .la-reply-all__fx-to-3 { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-reply-all:hover .la-reply-all__arrow, .la-reply-all.la-on .la-reply-all__arrow { animation: la-reply-all-swap 1.15s steps(1, end) both; }
.la-reply-all:hover .la-reply-all__fx-line, .la-reply-all.la-on .la-reply-all__fx-line { animation: la-reply-all-on 1.15s steps(1, end) both, la-reply-all-trail 1.15s linear both; }
.la-reply-all:hover .la-reply-all__fx-head-a, .la-reply-all.la-on .la-reply-all__fx-head-a { animation: la-reply-all-on 1.15s steps(1, end) both, la-reply-all-ride-a 1.15s linear both; }
.la-reply-all:hover .la-reply-all__fx-head-b, .la-reply-all.la-on .la-reply-all__fx-head-b { animation: la-reply-all-on 1.15s steps(1, end) both, la-reply-all-ride-b 1.15s linear both; }
.la-reply-all:hover .la-reply-all__fx-head-tip, .la-reply-all.la-on .la-reply-all__fx-head-tip { animation: la-reply-all-arms 1.15s linear both; }
.la-reply-all:hover .la-reply-all__fx-mail, .la-reply-all.la-on .la-reply-all__fx-mail { animation: la-reply-all-mail 1.15s both; }
.la-reply-all:hover .la-reply-all__fx-to-1, .la-reply-all.la-on .la-reply-all__fx-to-1 { animation: la-reply-all-to-1 1.15s both; }
.la-reply-all:hover .la-reply-all__fx-to-2, .la-reply-all.la-on .la-reply-all__fx-to-2 { animation: la-reply-all-to-2 1.15s both; }
.la-reply-all:hover .la-reply-all__fx-to-3, .la-reply-all.la-on .la-reply-all__fx-to-3 { animation: la-reply-all-to-3 1.15s both; }
@keyframes la-reply-all-swap {
  0% { opacity: 1; }
  12.17% { opacity: 0; }
  97.39%, 100% { opacity: 1; }
}
@keyframes la-reply-all-on {
  0% { opacity: 0; }
  12.17% { opacity: 1; }
  97.39%, 100% { opacity: 0; }
}
@keyframes la-reply-all-trail {
  0% { stroke-dasharray: 19.28 60; stroke-dashoffset: 0; }
  13.04% { stroke-dasharray: 19.28 60; stroke-dashoffset: 0; }
  14.96% { stroke-dasharray: 17.03 60; stroke-dashoffset: 0; }
  16.96% { stroke-dasharray: 14.48 60; stroke-dashoffset: 0; }
  18.7% { stroke-dasharray: 12.33 60; stroke-dashoffset: 0; }
  20.43% { stroke-dasharray: 10.48 60; stroke-dashoffset: 0; }
  22.17% { stroke-dasharray: 9.03 60; stroke-dashoffset: 0; }
  24.35% { stroke-dasharray: 7.72 60; stroke-dashoffset: 0; }
  26.96% { stroke-dasharray: 6.74 60; stroke-dashoffset: 0; }
  33.04% { stroke-dasharray: 6 60; stroke-dashoffset: 0; }
  48.7% { stroke-dasharray: 5.5 60; stroke-dashoffset: 0; }
  51.3% { stroke-dasharray: 6.24 60; stroke-dashoffset: 0; }
  53.22% { stroke-dasharray: 7.39 60; stroke-dashoffset: 0; }
  54.78% { stroke-dasharray: 8.88 60; stroke-dashoffset: 0; }
  56.09% { stroke-dasharray: 10.55 60; stroke-dashoffset: 0; }
  57.22% { stroke-dasharray: 12.25 60; stroke-dashoffset: 0; }
  58.43% { stroke-dasharray: 14.14 60; stroke-dashoffset: 0; }
  60% { stroke-dasharray: 16.25 60; stroke-dashoffset: 0; }
  62.17% { stroke-dasharray: 18.29 60; stroke-dashoffset: 0; }
  64.78% { stroke-dasharray: 19.32 60; stroke-dashoffset: -0.29; }
  68.7% { stroke-dasharray: 19.37 60; stroke-dashoffset: -0.81; }
  73.91% { stroke-dasharray: 19.37 60; stroke-dashoffset: -0.81; }
  80.87% { stroke-dasharray: 19.33 60; stroke-dashoffset: -0.41; }
  96.52% { stroke-dasharray: 19.28 60; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 19.28 60; stroke-dashoffset: 0; }
}
@keyframes la-reply-all-ride-a {
  0% { transform: translate(7px, 12px) rotate(0deg); }
  13.04% { transform: translate(7px, 12px) rotate(0deg); }
  14.96% { transform: translate(9.26px, 12px) rotate(0deg); }
  16.96% { transform: translate(11.81px, 12px) rotate(0deg); }
  18.7% { transform: translate(13.95px, 12px) rotate(0deg); }
  20.43% { transform: translate(15.8px, 12px) rotate(3.88deg); }
  22.17% { transform: translate(17.26px, 12px) rotate(16.21deg); }
  24.35% { transform: translate(18.56px, 12.04px) rotate(33.88deg); }
  26.96% { transform: translate(19.51px, 12.3px) rotate(47.93deg); }
  33.04% { transform: translate(20.16px, 12.63px) rotate(58.49deg); }
  48.7% { transform: translate(20.56px, 12.93px) rotate(65.63deg); }
  51.3% { transform: translate(19.95px, 12.51px) rotate(55.02deg); }
  53.22% { transform: translate(18.88px, 12.1px) rotate(38.53deg); }
  54.78% { transform: translate(17.4px, 12px) rotate(17.94deg); }
  56.09% { transform: translate(15.73px, 12px) rotate(3.52deg); }
  57.22% { transform: translate(14.03px, 12px) rotate(0deg); }
  58.43% { transform: translate(12.14px, 12px) rotate(0deg); }
  60% { transform: translate(10.03px, 12px) rotate(0deg); }
  62.17% { transform: translate(8px, 12px) rotate(0deg); }
  64.78% { transform: translate(6.68px, 12px) rotate(0deg); }
  68.7% { transform: translate(6.1px, 12px) rotate(0deg); }
  73.91% { transform: translate(6.1px, 12px) rotate(0deg); }
  80.87% { transform: translate(6.54px, 12px) rotate(0deg); }
  96.52% { transform: translate(7px, 12px) rotate(0deg); }
  100% { transform: translate(7px, 12px) rotate(0deg); }
}
@keyframes la-reply-all-ride-b {
  0% { transform: translate(2px, 12px) rotate(0deg); }
  13.04% { transform: translate(2px, 12px) rotate(0deg); }
  14.96% { transform: translate(4.26px, 12px) rotate(0deg); }
  16.96% { transform: translate(6.81px, 12px) rotate(0deg); }
  18.7% { transform: translate(8.95px, 12px) rotate(0deg); }
  20.43% { transform: translate(10.8px, 12px) rotate(0deg); }
  22.17% { transform: translate(12.26px, 12px) rotate(0deg); }
  24.35% { transform: translate(13.57px, 12px) rotate(0deg); }
  26.96% { transform: translate(14.55px, 12px) rotate(0.04deg); }
  33.04% { transform: translate(15.28px, 12px) rotate(1.55deg); }
  48.7% { transform: translate(15.78px, 12px) rotate(3.79deg); }
  51.3% { transform: translate(15.04px, 12px) rotate(0.82deg); }
  53.22% { transform: translate(13.89px, 12px) rotate(0deg); }
  54.78% { transform: translate(12.4px, 12px) rotate(0deg); }
  56.09% { transform: translate(10.73px, 12px) rotate(0deg); }
  57.22% { transform: translate(9.03px, 12px) rotate(0deg); }
  58.43% { transform: translate(7.14px, 12px) rotate(0deg); }
  60% { transform: translate(5.03px, 12px) rotate(0deg); }
  62.17% { transform: translate(3px, 12px) rotate(0deg); }
  64.78% { transform: translate(1.68px, 12px) rotate(0deg); }
  68.7% { transform: translate(1.1px, 12px) rotate(0deg); }
  73.91% { transform: translate(1.1px, 12px) rotate(0deg); }
  80.87% { transform: translate(1.54px, 12px) rotate(0deg); }
  96.52% { transform: translate(2px, 12px) rotate(0deg); }
  100% { transform: translate(2px, 12px) rotate(0deg); }
}
@keyframes la-reply-all-arms {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  13.04% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  14.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  16.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  18.7% { stroke-dasharray: 0.98 2; stroke-dashoffset: -0.03; }
  20.43% { stroke-dasharray: 0.79 2; stroke-dashoffset: -0.13; }
  22.17% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  24.35% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  26.96% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  33.04% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  48.7% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  51.3% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  53.22% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  54.78% { stroke-dasharray: 0.63 2; stroke-dashoffset: -0.2; }
  56.09% { stroke-dasharray: 0.79 2; stroke-dashoffset: -0.12; }
  57.22% { stroke-dasharray: 0.97 2; stroke-dashoffset: -0.04; }
  58.43% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  60% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  62.17% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  64.78% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  68.7% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  73.91% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  80.87% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  96.52% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-reply-all-mail {
  0% { opacity: 0; transform: translate(-19px, -6px) rotate(-14deg) scale(.3); animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; transform: translate(-19px, -6px) rotate(-14deg) scale(.3); animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  13.04% { opacity: 1; transform: translate(-12.5px, 0); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  28.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-reply-all-to-1 {
  0% { opacity: 0; transform: translate(5px, 5px); animation-timing-function: steps(1, end); }
  56.96% { opacity: 1; transform: translate(5px, 5px); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  77.39% { opacity: 1; transform: translate(-2px, -3px) rotate(-14deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  85.22% { opacity: 1; transform: translate(-4.7px, -7.5px) rotate(-14deg) scale(.3); animation-timing-function: steps(1, end); }
  85.3%, 100% { opacity: 0; transform: translate(-2px, -3px) scale(.3); }
}
@keyframes la-reply-all-to-2 {
  0% { opacity: 0; transform: translate(2px, 12px); animation-timing-function: steps(1, end); }
  56.96% { opacity: 1; transform: translate(2px, 12px); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  77.39% { opacity: 1; transform: translate(-8px, 12px) rotate(0deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  85.22% { opacity: 1; transform: translate(-12.8px, 12px) rotate(0deg) scale(.3); animation-timing-function: steps(1, end); }
  85.3%, 100% { opacity: 0; transform: translate(-8px, 12px) scale(.3); }
}
@keyframes la-reply-all-to-3 {
  0% { opacity: 0; transform: translate(5px, 19px); animation-timing-function: steps(1, end); }
  56.96% { opacity: 1; transform: translate(5px, 19px); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  77.39% { opacity: 1; transform: translate(-2px, 27px) rotate(14deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  85.22% { opacity: 1; transform: translate(-4.7px, 31.5px) rotate(14deg) scale(.3); animation-timing-function: steps(1, end); }
  85.3%, 100% { opacity: 0; transform: translate(-2px, 27px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-reply-all .la-reply-all__arrow, .la-reply-all .la-reply-all__fx-line, .la-reply-all .la-reply-all__fx-head-a, .la-reply-all .la-reply-all__fx-head-b, .la-reply-all .la-reply-all__fx-head-tip, .la-reply-all .la-reply-all__fx-mail, .la-reply-all .la-reply-all__fx-to-1, .la-reply-all .la-reply-all__fx-to-2, .la-reply-all .la-reply-all__fx-to-3 { animation: none !important; } }
`

export function ReplyAllIcon({ size = 24, animate, className, ...props }: ReplyAllIconProps) {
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
      className={`la-reply-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-reply-all__arrow">
        <path d="m12 17-5-5 5-5" />
        <path d="M22 18v-2a4 4 0 0 0-4-4H7" />
        <path d="m7 17-5-5 5-5" />
      </g>
      <path className="la-reply-all__fx-line" d="M22 18v-2a4 4 0 0 0-4-4H3" />
      <g className="la-reply-all__fx-head-a">
        <path className="la-reply-all__fx-head-tip" pathLength={1} d="M5-5 0 0l5 5" />
      </g>
      <g className="la-reply-all__fx-head-b">
        <path className="la-reply-all__fx-head-tip" pathLength={1} d="M5-5 0 0l5 5" />
      </g>
      <g className="la-reply-all__fx-mail">
        <rect className="la-reply-all__fx-mail-paper" x="2.9" y="8" width="10.6" height="8" rx="1.5" />
        <path className="la-reply-all__fx-mail-flap" d="m3.4 9.2 4.8 3.6 4.8-3.6" />
      </g>
      <g strokeWidth={1.6}>
        <g className="la-reply-all__fx-to-1">
          <path className="la-reply-all__fx-to-env" d="M-2.4-2.5h4.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM-3-1.8 0 .4l3-2.2" />
        </g>
        <g className="la-reply-all__fx-to-2">
          <path className="la-reply-all__fx-to-env" d="M-2.4-2.5h4.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM-3-1.8 0 .4l3-2.2" />
        </g>
        <g className="la-reply-all__fx-to-3">
          <path className="la-reply-all__fx-to-env" d="M-2.4-2.5h4.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM-3-1.8 0 .4l3-2.2" />
        </g>
      </g>
    </svg>
  )
}

export default ReplyAllIcon
