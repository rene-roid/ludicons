import { type SVGProps, useId } from 'react'

export interface WeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Strong as an ant: the weight heaves, heaves again and goes up, and there is an ant under it, carrying it along on
// its back, legs going; then it sets the load down with a thud. The weight pokes out of the top of the frame on
// purpose (base of weight-*).
const css = `
.la-weight { overflow: visible; }
.la-weight .la-weight__fx-ant { opacity: 0; }
.la-weight .la-weight__fx-ant-step-2 { opacity: 0; }
.la-weight:hover .la-weight__load, .la-weight.la-on .la-weight__load { animation: la-weight-lift 1.2s both; }
.la-weight:hover .la-weight__fx-ant-back, .la-weight.la-on .la-weight__fx-ant-back { animation: la-weight-rise 1.2s both; }
.la-weight:hover .la-weight__fx-ant, .la-weight.la-on .la-weight__fx-ant { animation: la-weight-ant-show 1.2s both; }
.la-weight:hover .la-weight__fx-ant-step-1, .la-weight.la-on .la-weight__fx-ant-step-1 { animation: la-weight-ant-step-1-hide 1.2s both; }
.la-weight:hover .la-weight__fx-ant-step-2, .la-weight.la-on .la-weight__fx-ant-step-2 { animation: la-weight-ant-step-2-show 1.2s both; }
@keyframes la-weight-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.58% { transform: translate(0.5px, -8.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.92% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: translate(-0.5px, -8.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.67% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.08% { transform: translate(0.5px, -8.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.42% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: translate(-0.5px, -8.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.42% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.08% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-weight-rise {
  0% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translate(0px, 8.22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.58% { transform: translate(0.5px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: translate(-0.5px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.08% { transform: translate(0.5px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.42% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: translate(-0.5px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.42% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.75% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.08% { transform: translate(0px, 11.11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: translate(0px, 10px); }
}
@keyframes la-weight-ant-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.75% { opacity: 1; animation-timing-function: steps(1, end); }
  78.75%, 100% { opacity: 0; }
}
@keyframes la-weight-ant-step-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35.83% { opacity: 0; animation-timing-function: steps(1, end); }
  39.58% { opacity: 1; animation-timing-function: steps(1, end); }
  43.92% { opacity: 0; animation-timing-function: steps(1, end); }
  48.33% { opacity: 1; animation-timing-function: steps(1, end); }
  52.67% { opacity: 0; animation-timing-function: steps(1, end); }
  57.08% { opacity: 1; animation-timing-function: steps(1, end); }
  61.42% { opacity: 0; animation-timing-function: steps(1, end); }
  65.83%, 100% { opacity: 1; }
}
@keyframes la-weight-ant-step-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; animation-timing-function: steps(1, end); }
  39.58% { opacity: 0; animation-timing-function: steps(1, end); }
  43.92% { opacity: 1; animation-timing-function: steps(1, end); }
  48.33% { opacity: 0; animation-timing-function: steps(1, end); }
  52.67% { opacity: 1; animation-timing-function: steps(1, end); }
  57.08% { opacity: 0; animation-timing-function: steps(1, end); }
  61.42% { opacity: 1; animation-timing-function: steps(1, end); }
  65.83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-weight .la-weight__load, .la-weight .la-weight__fx-ant-back, .la-weight .la-weight__fx-ant, .la-weight .la-weight__fx-ant-step-1, .la-weight .la-weight__fx-ant-step-2 { animation: none !important; } }
`

export function WeightIcon({ size = 24, animate, className, ...props }: WeightIconProps) {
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
      className={`la-weight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-weight-floor-${uid}`}>
          <path d="M-4 9h32v14.2H-4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-weight-floor-${uid})`}>
        <g className="la-weight__fx-ant" fill="currentColor" stroke="none">
          <g className="la-weight__fx-ant-back">
            <ellipse className="la-weight__fx-ant-tail" cx="18" cy="17" rx="3.7" ry="2.7" />
            <circle className="la-weight__fx-ant-chest" cx="12.2" cy="17.3" r="1.8" />
            <circle className="la-weight__fx-ant-head" cx="6.8" cy="17" r="2.6" />
            <g className="la-weight__fx-ant-lines" fill="none" stroke="currentColor" strokeWidth={1.4}>
              <path className="la-weight__fx-ant-neck" d="M7 17.3h9M5 15.6 2.8 14.9 1.6 16.8" />
              <path className="la-weight__fx-ant-step-1" d="M11.4 18.2 8.8 20 8.2 22.5M12.2 18.4v4.1M13 18.2l2.6 1.8.6 2.5" />
              <path className="la-weight__fx-ant-step-2" d="M11.4 18.2 10 20.2 10.2 22.5M12.2 18.4 13.6 20l.2 2.5M13 18.2l4 2 1.4 2.3" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-weight__load">
        <circle cx="12" cy="5" r="3" />
        <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
      </g>
    </svg>
  )
}

export default WeightIcon
