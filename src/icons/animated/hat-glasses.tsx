import { useId, type SVGProps } from 'react'

export interface HatGlassesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Undercover: the hat is tugged down low and the shades go black; two eyes peer out of the dark, left, then right. Nobody there,
// so the shades clear and he lifts his hat to you with a wink.
const css = `
.la-hat-glasses .la-hat-glasses__hat { transform-box: view-box; transform-origin: 21px 11px; }
.la-hat-glasses .la-hat-glasses__fx-shade, .la-hat-glasses .la-hat-glasses__fx-pupil-l, .la-hat-glasses .la-hat-glasses__fx-pupil-r { opacity: 0; }
.la-hat-glasses .la-hat-glasses__fx-pupil-r, .la-hat-glasses .la-hat-glasses__lid { transform-box: fill-box; transform-origin: center; }
.la-hat-glasses:hover .la-hat-glasses__hat, .la-hat-glasses.la-on .la-hat-glasses__hat { animation: la-hat-glasses-hat 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__glasses, .la-hat-glasses.la-on .la-hat-glasses__glasses { animation: la-hat-glasses-glasses 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__fx-shade, .la-hat-glasses.la-on .la-hat-glasses__fx-shade { animation: la-hat-glasses-fx-shade 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__look, .la-hat-glasses.la-on .la-hat-glasses__look { animation: la-hat-glasses-look 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__lid, .la-hat-glasses.la-on .la-hat-glasses__lid { animation: la-hat-glasses-lid 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__fx-pupil-l, .la-hat-glasses.la-on .la-hat-glasses__fx-pupil-l { animation: la-hat-glasses-fx-pupil-l 1.35s both; }
.la-hat-glasses:hover .la-hat-glasses__fx-pupil-r, .la-hat-glasses.la-on .la-hat-glasses__fx-pupil-r { animation: la-hat-glasses-fx-pupil-r 1.35s both; }
@keyframes la-hat-glasses-hat {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.33% { transform: translateY(2.2px); animation-timing-function: linear; }
  60.74% { transform: translateY(2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { transform: rotate(12deg); animation-timing-function: linear; }
  83.7% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hat-glasses-glasses {
  0% { transform: none; animation-timing-function: linear; }
  12.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.04% { transform: translateY(1px); animation-timing-function: linear; }
  60.74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.11% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hat-glasses-fx-shade {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; animation-timing-function: steps(1, end); }
  60.74% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hat-glasses-look {
  0% { transform: none; animation-timing-function: linear; }
  28.89% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: translateX(-1.3px); animation-timing-function: linear; }
  42.96% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.63% { transform: translateX(1.3px); animation-timing-function: linear; }
  60.74% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hat-glasses-lid {
  0% { transform: scaleY(0); animation-timing-function: linear; }
  22.22% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.41% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hat-glasses-fx-pupil-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  60.74% { opacity: 1; animation-timing-function: steps(1, end); }
  91.11% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hat-glasses-fx-pupil-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60.74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.07% { opacity: 1; transform: scale(1.35, .4); animation-timing-function: steps(1, end); }
  83.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.11% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hat-glasses .la-hat-glasses__hat, .la-hat-glasses .la-hat-glasses__glasses, .la-hat-glasses .la-hat-glasses__fx-shade, .la-hat-glasses .la-hat-glasses__look, .la-hat-glasses .la-hat-glasses__lid, .la-hat-glasses .la-hat-glasses__fx-pupil-l, .la-hat-glasses .la-hat-glasses__fx-pupil-r { animation: none !important; } }
`

export function HatGlassesIcon({ size = 24, animate, className, ...props }: HatGlassesIconProps) {
  const uid = `la-hat-glasses-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-hat-glasses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-hat-glasses__look" fill="#000" stroke="none">
            <circle className="la-hat-glasses__lid" cx="7" cy="18" r="1.4" />
            <circle className="la-hat-glasses__lid" cx="17" cy="18" r="1.4" />
          </g>
        </mask>
      </defs>
      <g className="la-hat-glasses__glasses">
        <path d="M14 18a2 2 0 0 0-4 0" />
        <circle cx="17" cy="18" r="3" />
        <circle cx="7" cy="18" r="3" />
        <g mask={`url(#${uid}-eyes)`}>
          <path className="la-hat-glasses__fx-shade" fill="currentColor" stroke="none" d="M3.5 18a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0zM13.5 18a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
        </g>
        <circle className="la-hat-glasses__fx-pupil-l" cx="7" cy="18" r="1.2" fill="currentColor" stroke="none" />
        <circle className="la-hat-glasses__fx-pupil-r" cx="17" cy="18" r="1.2" fill="currentColor" stroke="none" />
      </g>
      <g className="la-hat-glasses__hat">
        <path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11" />
        <path d="M2 11h20" />
      </g>
    </svg>
  )
}

export default HatGlassesIcon
