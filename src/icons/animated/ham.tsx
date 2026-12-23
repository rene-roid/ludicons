import { useId, type SVGProps } from 'react'

export interface HamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carved: a kitchen knife slides in across the ham, saws back and through, and the end comes away as one thick dark
// slice that drops off, leaving a fresh cut face further up; then the ham fills back out to its full size.
const css = `
.la-ham { overflow: visible; }
.la-ham .la-ham__face { transform-box: view-box; transform-origin: 8px 16px; }
.la-ham .la-ham__fx-slice { opacity: 0; transform-box: view-box; transform-origin: 8px 16px; }
.la-ham .la-ham__fx-blade { opacity: 0; transform-box: view-box; transform-origin: 2px 3px; }
.la-ham .la-ham__gap { transform: scale(0); transform-box: view-box; transform-origin: 2px 3px; }
.la-ham:hover .la-ham__face, .la-ham.la-on .la-ham__face { animation: la-ham-face 1.2s both; }
.la-ham:hover .la-ham__rind, .la-ham.la-on .la-ham__rind { animation: la-ham-rind 1.2s both; }
.la-ham:hover .la-ham__fx-slice, .la-ham.la-on .la-ham__fx-slice { animation: la-ham-fx-slice 1.2s both; }
.la-ham:hover .la-ham__fx-blade, .la-ham.la-on .la-ham__fx-blade { animation: la-ham-fx-blade 1.2s both; }
.la-ham:hover .la-ham__gap, .la-ham.la-on .la-ham__gap { animation: la-ham-gap 1.2s both; }
@keyframes la-ham-face {
  0% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translate(3.54px, -3.54px) scale(0.8780); animation-timing-function: steps(1, end); }
  66.67% { transform: translate(3.54px, -3.54px) scale(0.8780); animation-timing-function: linear; }
  69.79% { transform: translate(2.64px, -2.64px) scale(0.9342); animation-timing-function: linear; }
  72.92% { transform: translate(1.88px, -1.88px) scale(0.9671); animation-timing-function: linear; }
  76.04% { transform: translate(1.26px, -1.26px) scale(0.9854); animation-timing-function: linear; }
  79.17% { transform: translate(0.77px, -0.77px) scale(0.9946); animation-timing-function: linear; }
  82.29% { transform: translate(0.41px, -0.41px) scale(0.9985); animation-timing-function: linear; }
  85.42% { transform: translate(0.17px, -0.17px) scale(0.9997); animation-timing-function: linear; }
  88.54% { transform: translate(0.04px, -0.04px) scale(1.0000); animation-timing-function: linear; }
  91.67% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-ham-rind {
  0% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translate(3.54px, -3.54px); animation-timing-function: steps(1, end); }
  66.67% { transform: translate(3.54px, -3.54px); animation-timing-function: linear; }
  69.79% { transform: translate(2.64px, -2.64px); animation-timing-function: linear; }
  72.92% { transform: translate(1.88px, -1.88px); animation-timing-function: linear; }
  76.04% { transform: translate(1.26px, -1.26px); animation-timing-function: linear; }
  79.17% { transform: translate(0.77px, -0.77px); animation-timing-function: linear; }
  82.29% { transform: translate(0.41px, -0.41px); animation-timing-function: linear; }
  85.42% { transform: translate(0.17px, -0.17px); animation-timing-function: linear; }
  88.54% { transform: translate(0.04px, -0.04px); animation-timing-function: linear; }
  91.67% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-ham-fx-slice {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  59% { opacity: 1; transform: translate(-2.5px, 3.5px) rotate(-30deg) scale(.25); animation-timing-function: steps(1, end); }
  59.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-ham-fx-blade {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translate(-2.12px, -2.12px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { opacity: 1; transform: none; animation-timing-function: linear; }
  17% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  24% { opacity: 1; transform: translate(-3.18px, -3.18px); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  31% { opacity: 1; transform: translate(0.57px, 0.57px); animation-timing-function: linear; }
  34% { opacity: 1; transform: translate(0.57px, 0.57px); animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  42% { opacity: 1; transform: translate(-6.36px, -6.36px) scale(0.6); animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0); }
}
@keyframes la-ham-gap {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  4% { transform: translate(-2.12px, -2.12px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: none; animation-timing-function: linear; }
  17% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translate(-3.18px, -3.18px); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  31% { transform: translate(0.57px, 0.57px); animation-timing-function: linear; }
  34% { transform: translate(0.57px, 0.57px); animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  42% { transform: translate(-6.36px, -6.36px) scale(0.6); animation-timing-function: steps(1, end); }
  42.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-ham .la-ham__face, .la-ham .la-ham__rind, .la-ham .la-ham__fx-slice, .la-ham .la-ham__fx-blade, .la-ham .la-ham__gap { animation: none !important; } }
`

export function HamIcon({ size = 24, animate, className, ...props }: HamIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-ham${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-ham-rind-${id}`}><path className="la-ham__rind" d="M-4.728 3.272 20.728 28.728 40 9 14-16z" /></clipPath>
        <mask id={`la-ham-gap-${id}`} maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26">
          <rect x="-1" y="-1" width="26" height="26" fill="#fff" stroke="none" />
          <path className="la-ham__gap" stroke="#000" strokeWidth={3.4} fill="#000" d="M7.25 6.56L15.74 15.04Q17.58 17.87 16.66 20.49L4.99 8.82z" />
          <path className="la-ham__gap" stroke="#000" strokeWidth={4.8} d="M3.01 3.73L6.55 7.26" />
        </mask>
      </defs>
      <g mask={`url(#la-ham-gap-${id})`}>
        <g clipPath={`url(#la-ham-rind-${id})`}>
          <path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" />
        </g>
        <g className="la-ham__face">
          <path d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
          <path d="m8.5 16.5-1-1" />
        </g>
        <path className="la-ham__fx-slice" fill="currentColor" d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" />
      </g>
      <path d="M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025" />
      <path className="la-ham__fx-blade" fill="currentColor" strokeWidth={0.8} d="M7.25 6.56L15.74 15.04Q17.58 17.87 16.66 20.49L4.99 8.82z" />
      <path className="la-ham__fx-blade" strokeWidth={2.2} d="M3.01 3.73L6.55 7.26" />
    </svg>
  )
}

export default HamIcon
