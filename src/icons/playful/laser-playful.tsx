import { type SVGProps, useId } from 'react'

export interface LaserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cat and laser pointer: the dot flits up the wall, a cat pops up and follows it with its eyes, crouches and leaps
// with a paw out, the dot flicks away at the last moment, and when the cat has dropped out of sight it burns on in
// its old place.
const css = `
.la-laser-playful .la-laser-playful__beam { transform-box: view-box; transform-origin: 22px 12px; }
.la-laser-playful .la-laser-playful__rays { transform-box: view-box; transform-origin: 9px 12px; }
.la-laser-playful .la-laser-playful__fx-cat { opacity: 0; }
.la-laser-playful:hover .la-laser-playful__rays, .la-laser-playful.la-on .la-laser-playful__rays { animation: la-laser-playful-rays 1.3s both; }
.la-laser-playful:hover .la-laser-playful__beam, .la-laser-playful.la-on .la-laser-playful__beam { animation: la-laser-playful-beam 1.3s both; }
.la-laser-playful:hover .la-laser-playful__fx-cat, .la-laser-playful.la-on .la-laser-playful__fx-cat { animation: la-laser-playful-cat 1.3s both; }
.la-laser-playful:hover .la-laser-playful__fx-cat-paws, .la-laser-playful.la-on .la-laser-playful__fx-cat-paws { animation: la-laser-playful-paws 1.3s both; }
.la-laser-playful:hover .la-laser-playful__fx-cat-look, .la-laser-playful.la-on .la-laser-playful__fx-cat-look { animation: la-laser-playful-look 1.3s both; }
@keyframes la-laser-playful-rays {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.69% { opacity: 1; transform: scale(.45); animation-timing-function: steps(1, end); }
  7.77% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  83.08% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.85% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-laser-playful-beam {
  0% { transform: none; animation-timing-function: linear; }
  6.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.92% { transform: rotate(24deg); animation-timing-function: linear; }
  24.62% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { transform: rotate(12deg); animation-timing-function: linear; }
  46.15% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.08% { transform: rotate(50deg); animation-timing-function: linear; }
  71.54% { transform: rotate(50deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.08% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-laser-playful-cat {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  12.31% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  33.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.54% { opacity: 1; transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56.15% { opacity: 1; transform: translateY(-7px); animation-timing-function: linear; }
  60% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  75.38% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  75.46% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-laser-playful-paws {
  0% { transform: translate(-5px, 9px); animation-timing-function: linear; }
  43.08% { transform: translate(-5px, 9px); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  54% { transform: none; animation-timing-function: linear; }
  60% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.69% { transform: translate(-5px, 9px); animation-timing-function: linear; }
  100% { transform: translate(-5px, 9px); }
}
@keyframes la-laser-playful-look {
  0% { transform: translate(0.4px, -0.6px); animation-timing-function: linear; }
  24.62% { transform: translate(0.4px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { transform: translate(0.7px, 0px); animation-timing-function: linear; }
  46.15% { transform: translate(0.7px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.08% { transform: translate(0.6px, -0.6px); animation-timing-function: linear; }
  100% { transform: translate(0.6px, -0.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-laser-playful .la-laser-playful__rays, .la-laser-playful .la-laser-playful__beam, .la-laser-playful .la-laser-playful__fx-cat, .la-laser-playful .la-laser-playful__fx-cat-paws, .la-laser-playful .la-laser-playful__fx-cat-look { animation: none !important; } }
`

export function LaserPlayfulIcon({ size = 24, animate, className, ...props }: LaserPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-laser-playful-floor-${uid}`
  const eyesId = `la-laser-playful-eyes-${uid}`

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
      className={`la-laser-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="16" height="23" />
        </clipPath>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="-2" y="0" width="22" height="40">
          <rect x="-2" width="22" height="40" fill="white" stroke="none" />
          <path fill="black" stroke="none" d="M2.7 17.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0zM6.7 17.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0z" />
        </mask>
      </defs>
      <g className="la-laser-playful__rays">
        <path d="m13 8 .95-.95" />
        <path d="M13.95 16.95 13 16" />
        <path d="M4 12H2" />
        <path d="M4.05 16.95 5 16" />
        <path d="m5 8-.95-.95" />
        <path d="M9 19v-2" />
        <path d="M9 7V5" />
      </g>
      <g className="la-laser-playful__beam">
        <path d="M22 12h-9" />
        <path d="M9 12h.01" />
      </g>
      <g clipPath={`url(#${floorId})`}>
        <g className="la-laser-playful__fx-cat">
          <g mask={`url(#${eyesId})`}>
            <path className="la-laser-playful__fx-cat-paws" strokeWidth={3} d="M7.8 23L13.5 13" />
            <path className="la-laser-playful__fx-cat-body" fill="currentColor" stroke="none" d="M3.0999999999999996 19h6.4v16h-6.4z" />
            <path className="la-laser-playful__fx-cat-head" fill="currentColor" strokeWidth={1} d="M2 12.4L4.5 14.6h3.6L10.6 12.4V18.4C10.6 21 8.7 22.4 6.3 22.4S2 21 2 18.4z" />
          </g>
          <path className="la-laser-playful__fx-cat-look" fill="currentColor" stroke="none" d="M3.45 17.9a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0zM7.45 17.9a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0z" />
        </g>
      </g>
    </svg>
  )
}

export default LaserPlayfulIcon
