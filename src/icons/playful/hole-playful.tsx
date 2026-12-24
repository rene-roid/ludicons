import { useId, type SVGProps } from 'react'

export interface HolePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rabbit hole: two long ears come up out of the dark and turn about to listen, then the rabbit pops up, looks left and right, gets a
// fright and is gone again, ears last.
const css = `
.la-hole-playful .la-hole-playful__fx-rabbit, .la-hole-playful .la-hole-playful__fx-gap { opacity: 0; }
.la-hole-playful .la-hole-playful__ear-l { transform-box: view-box; transform-origin: 9.9px 9.5px; }
.la-hole-playful .la-hole-playful__ear-r { transform-box: view-box; transform-origin: 14.1px 9.5px; }
.la-hole-playful .la-hole-playful__eye { transform-box: fill-box; transform-origin: center; }
.la-hole-playful:hover .la-hole-playful__rabbit, .la-hole-playful.la-on .la-hole-playful__rabbit { animation: la-hole-playful-rabbit 1.3s both; }
.la-hole-playful:hover .la-hole-playful__fx-rabbit, .la-hole-playful.la-on .la-hole-playful__fx-rabbit { animation: la-hole-playful-fx-rabbit 1.3s both; }
.la-hole-playful:hover .la-hole-playful__fx-gap, .la-hole-playful.la-on .la-hole-playful__fx-gap { animation: la-hole-playful-fx-gap 1.3s both; }
.la-hole-playful:hover .la-hole-playful__neck, .la-hole-playful.la-on .la-hole-playful__neck { animation: la-hole-playful-neck 1.3s both; }
.la-hole-playful:hover .la-hole-playful__ear-l, .la-hole-playful.la-on .la-hole-playful__ear-l { animation: la-hole-playful-ear-l 1.3s both; }
.la-hole-playful:hover .la-hole-playful__ear-r, .la-hole-playful.la-on .la-hole-playful__ear-r { animation: la-hole-playful-ear-r 1.3s both; }
.la-hole-playful:hover .la-hole-playful__look, .la-hole-playful.la-on .la-hole-playful__look { animation: la-hole-playful-look 1.3s both; }
.la-hole-playful:hover .la-hole-playful__eye, .la-hole-playful.la-on .la-hole-playful__eye { animation: la-hole-playful-eye 1.3s both; }
@keyframes la-hole-playful-rabbit {
  0% { transform: translateY(16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62% { transform: translateY(5.8px); animation-timing-function: linear; }
  33.08% { transform: translateY(5.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.92% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.15% { transform: none; animation-timing-function: linear; }
  77.69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.31% { transform: translateY(16px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-hole-playful-fx-rabbit {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  93.08% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hole-playful-fx-gap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  93.08% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hole-playful-neck {
  0% { transform: translateY(7px); animation-timing-function: linear; }
  36.92% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.15% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hole-playful-ear-l {
  0% { transform: none; animation-timing-function: linear; }
  16.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.31% { transform: rotate(-26deg); animation-timing-function: linear; }
  26.92% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.08% { transform: none; animation-timing-function: linear; }
  77.69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.54% { transform: rotate(4deg); }
  100% { transform: none; }
}
@keyframes la-hole-playful-ear-r {
  0% { transform: none; animation-timing-function: linear; }
  19.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: rotate(26deg); animation-timing-function: linear; }
  29.23% { transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.62% { transform: none; animation-timing-function: linear; }
  77.69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.54% { transform: rotate(-4deg); }
  100% { transform: none; }
}
@keyframes la-hole-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  46.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.54% { transform: translateX(-1.1px); animation-timing-function: linear; }
  60.77% { transform: translateX(-1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.15% { transform: translateX(1.3px); animation-timing-function: linear; }
  75.38% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.23% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hole-playful-eye {
  0% { transform: none; animation-timing-function: linear; }
  77.69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.77% { transform: scale(1.35); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hole-playful .la-hole-playful__rabbit, .la-hole-playful .la-hole-playful__fx-rabbit, .la-hole-playful .la-hole-playful__fx-gap, .la-hole-playful .la-hole-playful__neck, .la-hole-playful .la-hole-playful__ear-l, .la-hole-playful .la-hole-playful__ear-r, .la-hole-playful .la-hole-playful__look, .la-hole-playful .la-hole-playful__eye { animation: none !important; } }
`

export function HolePlayfulIcon({ size = 24, animate, className, ...props }: HolePlayfulIconProps) {
  const uid = `la-hole-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-hole-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-back`}><path d="M0 0h24v14H0z" /></clipPath>
        <clipPath id={`${uid}-mouth`}><path d="M0 0h24v12.5h-3.8a8.2 4 0 0 1-16.4 0H0z" /></clipPath>
        <mask id={`${uid}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${uid}-back)`}>
            <g className="la-hole-playful__rabbit">
              <g className="la-hole-playful__fx-gap" stroke="#000" fill="#000">
                <path className="la-hole-playful__ear-l" strokeWidth={5.6} d="M9.9 8.9 9.3 3" />
                <path className="la-hole-playful__ear-r" strokeWidth={5.6} d="M14.1 8.9 14.7 3" />
                <g className="la-hole-playful__neck"><path strokeWidth={2.6} d="M7.4 11.2C7.4 8.7 9.4 7 12 7s4.6 1.7 4.6 4.2c0 1.5 1.3 2.3 1.3 5V21H6.1v-4.8c0-2.7 1.3-3.5 1.3-5z" /></g>
              </g>
            </g>
          </g>
        </mask>
        <mask id={`${uid}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-hole-playful__look" fill="#000" stroke="none">
            <circle className="la-hole-playful__eye" cx="10" cy="11.2" r=".95" />
            <circle className="la-hole-playful__eye" cx="14" cy="11.2" r=".95" />
            <ellipse cx="12" cy="13.7" rx="1.1" ry=".75" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${uid}-behind)`}>
        <path d="M2.57 14a10 6 0 0 1 18.86 0" />
        <ellipse cx="12" cy="12" rx="10" ry="6" />
      </g>
      <g clipPath={`url(#${uid}-mouth)`}>
        <g className="la-hole-playful__rabbit">
          <g className="la-hole-playful__fx-rabbit" strokeWidth={3}>
            <g className="la-hole-playful__ear-l"><path className="la-hole-playful__fx-rabbit-ear" d="M9.9 8.9 9.3 3" /></g>
            <g className="la-hole-playful__ear-r"><path className="la-hole-playful__fx-rabbit-ear" d="M14.1 8.9 14.7 3" /></g>
            <g className="la-hole-playful__neck"><path className="la-hole-playful__fx-rabbit-head" fill="currentColor" stroke="none" mask={`url(#${uid}-face)`} d="M7.4 11.2C7.4 8.7 9.4 7 12 7s4.6 1.7 4.6 4.2c0 1.5 1.3 2.3 1.3 5V21H6.1v-4.8c0-2.7 1.3-3.5 1.3-5z" /></g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default HolePlayfulIcon
