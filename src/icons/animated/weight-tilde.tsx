import { type SVGProps, useId } from 'react'

export interface WeightTildeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More or less: an ant heaves the weight up on its back like on weight, and with every step the tilde tips over the
// other way, unable to settle on a figure, until the load is set down with a thud.
const css = `
.la-weight-tilde { overflow: visible; }
.la-weight-tilde .la-weight-tilde__fx-ant { opacity: 0; }
.la-weight-tilde .la-weight-tilde__fx-ant-step-2 { opacity: 0; }
.la-weight-tilde .la-weight-tilde__fx-tilde { opacity: 0; }
.la-weight-tilde:hover .la-weight-tilde__load, .la-weight-tilde.la-on .la-weight-tilde__load { animation: la-weight-tilde-lift 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-ant-back, .la-weight-tilde.la-on .la-weight-tilde__fx-ant-back { animation: la-weight-tilde-rise 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-ant, .la-weight-tilde.la-on .la-weight-tilde__fx-ant { animation: la-weight-tilde-ant-show 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-ant-step-1, .la-weight-tilde.la-on .la-weight-tilde__fx-ant-step-1 { animation: la-weight-tilde-ant-step-1-hide 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-ant-step-2, .la-weight-tilde.la-on .la-weight-tilde__fx-ant-step-2 { animation: la-weight-tilde-ant-step-2-show 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-tilde-wave, .la-weight-tilde.la-on .la-weight-tilde__fx-tilde-wave { animation: la-weight-tilde-waver 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__tilde, .la-weight-tilde.la-on .la-weight-tilde__tilde { animation: la-weight-tilde-tilde-hide 1.2s both; }
.la-weight-tilde:hover .la-weight-tilde__fx-tilde, .la-weight-tilde.la-on .la-weight-tilde__fx-tilde { animation: la-weight-tilde-tilde-show 1.2s both; }
@keyframes la-weight-tilde-lift {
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
@keyframes la-weight-tilde-rise {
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
@keyframes la-weight-tilde-ant-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.75% { opacity: 1; animation-timing-function: steps(1, end); }
  78.75%, 100% { opacity: 0; }
}
@keyframes la-weight-tilde-ant-step-1-hide {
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
@keyframes la-weight-tilde-ant-step-2-show {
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
@keyframes la-weight-tilde-waver {
  0% { d: path("M8 15C9 13.67 11 13.67 12 15 13 16.33 15 16.33 16 15"); animation-timing-function: linear; }
  35% { d: path("M8 15C9 13.67 11 13.67 12 15 13 16.33 15 16.33 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { d: path("M8 15C9 17.66 11 17.66 12 15 13 12.34 15 12.34 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { d: path("M8 15C9 12.34 11 12.34 12 15 13 17.66 15 17.66 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.17% { d: path("M8 15C9 17.66 11 17.66 12 15 13 12.34 15 12.34 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { d: path("M8 15C9 12.34 11 12.34 12 15 13 17.66 15 17.66 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { d: path("M8 15C9 12.87 11 12.87 12 15 13 17.13 15 17.13 16 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { d: path("M8 15C9 13.67 11 13.67 12 15 13 16.33 15 16.33 16 15"); }
}
@keyframes la-weight-tilde-tilde-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 1; }
}
@keyframes la-weight-tilde-tilde-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-weight-tilde .la-weight-tilde__load, .la-weight-tilde .la-weight-tilde__fx-ant-back, .la-weight-tilde .la-weight-tilde__fx-ant, .la-weight-tilde .la-weight-tilde__fx-ant-step-1, .la-weight-tilde .la-weight-tilde__fx-ant-step-2, .la-weight-tilde .la-weight-tilde__fx-tilde-wave, .la-weight-tilde .la-weight-tilde__tilde, .la-weight-tilde .la-weight-tilde__fx-tilde { animation: none !important; } }
`

export function WeightTildeIcon({ size = 24, animate, className, ...props }: WeightTildeIconProps) {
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
      className={`la-weight-tilde${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-weight-tilde-floor-${uid}`}>
          <path d="M-4 9h32v14.2H-4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-weight-tilde-floor-${uid})`}>
        <g className="la-weight-tilde__fx-ant" fill="currentColor" stroke="none">
          <g className="la-weight-tilde__fx-ant-back">
            <ellipse className="la-weight-tilde__fx-ant-tail" cx="18" cy="17" rx="3.7" ry="2.7" />
            <circle className="la-weight-tilde__fx-ant-chest" cx="12.2" cy="17.3" r="1.8" />
            <circle className="la-weight-tilde__fx-ant-head" cx="6.8" cy="17" r="2.6" />
            <g className="la-weight-tilde__fx-ant-lines" fill="none" stroke="currentColor" strokeWidth={1.4}>
              <path className="la-weight-tilde__fx-ant-neck" d="M7 17.3h9M5 15.6 2.8 14.9 1.6 16.8" />
              <path className="la-weight-tilde__fx-ant-step-1" d="M11.4 18.2 8.8 20 8.2 22.5M12.2 18.4v4.1M13 18.2l2.6 1.8.6 2.5" />
              <path className="la-weight-tilde__fx-ant-step-2" d="M11.4 18.2 10 20.2 10.2 22.5M12.2 18.4 13.6 20l.2 2.5M13 18.2l4 2 1.4 2.3" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-weight-tilde__load">
        <path d="M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z" />
        <path className="la-weight-tilde__tilde" d="M7.999 15a2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0" />
        <g className="la-weight-tilde__fx-tilde">
          <path className="la-weight-tilde__fx-tilde-wave" d="M8 15C9 13.67 11 13.67 12 15 13 16.33 15 16.33 16 15" />
        </g>
        <circle cx="12" cy="5" r="3" />
      </g>
    </svg>
  )
}

export default WeightTildeIcon
