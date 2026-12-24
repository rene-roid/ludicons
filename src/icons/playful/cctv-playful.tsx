import type { SVGProps } from 'react'

export interface CctvPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught on camera: a mouse scurries in across the floor and the camera turns down on its arm after it, following
// it all the way; the mouse stops, looks up at the lens, the red light flashes at it, and it bolts back where it
// came from with the camera swinging up behind it.
const css = `
.la-cctv-playful .la-cctv-playful__fx-mouse { opacity: 0; }
.la-cctv-playful .la-cctv-playful__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv-playful .la-cctv-playful__led { transform-box: fill-box; transform-origin: center; }
.la-cctv-playful .la-cctv-playful__fx-mouse { transform-box: view-box; transform-origin: 10px 23.4px; }
.la-cctv-playful:hover .la-cctv-playful__cam, .la-cctv-playful.la-on .la-cctv-playful__cam { animation: la-cctv-playful-cam 1.3s both; }
.la-cctv-playful:hover .la-cctv-playful__led, .la-cctv-playful.la-on .la-cctv-playful__led { animation: la-cctv-playful-led 1.3s both; }
.la-cctv-playful:hover .la-cctv-playful__fx-mouse, .la-cctv-playful.la-on .la-cctv-playful__fx-mouse { animation: la-cctv-playful-mouse 1.3s both; }
@keyframes la-cctv-playful-cam {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.85% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 65.38% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  81.54% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.15%, 100% { transform: none; }
}
@keyframes la-cctv-playful-led {
  0%, 44.62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: scale(1.9); animation-timing-function: steps(1, end); }
  51.15% { opacity: 0; transform: scale(1.9); animation-timing-function: steps(1, end); }
  55.77% { opacity: 1; transform: scale(1.9); animation-timing-function: steps(1, end); }
  61.92% { opacity: 0; transform: scale(1.9); animation-timing-function: steps(1, end); }
  66.54%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cctv-playful-mouse {
  0% { opacity: 0; transform: translate(8px, 0px) scale(0.2, 0.2); animation-timing-function: steps(1, end); }
  5.38% { opacity: 1; transform: translate(8px, 0px) scale(0.2, 0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.54% { opacity: 1; transform: translate(6.4px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  14.9% { opacity: 1; transform: translate(5.6px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  18.27% { opacity: 1; transform: translate(4.8px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  21.63% { opacity: 1; transform: translate(4px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  25% { opacity: 1; transform: translate(3.2px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  28.37% { opacity: 1; transform: translate(2.4px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  31.73% { opacity: 1; transform: translate(1.6px, 0px) scale(1, 1); animation-timing-function: ease-out; }
  35.1% { opacity: 1; transform: translate(0.8px, -0.7px) scale(1, 1); animation-timing-function: ease-in; }
  38.46%, 60.77% { opacity: 1; transform: translate(0px, 0px) scale(1, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.08% { opacity: 1; transform: translate(0px, -1.2px) scale(1, 1); animation-timing-function: steps(1, end); }
  63.23% { opacity: 1; transform: translate(0px, -1.2px) scale(-1, 1); animation-timing-function: ease-in; }
  65.38% { opacity: 1; transform: translate(0px, 0px) scale(-1, 1); animation-timing-function: ease-out; }
  69.04% { opacity: 1; transform: translate(1.6px, -0.7px) scale(-1, 1); animation-timing-function: ease-in; }
  72.69% { opacity: 1; transform: translate(3.2px, 0px) scale(-1, 1); animation-timing-function: ease-out; }
  76.35% { opacity: 1; transform: translate(4.8px, -0.7px) scale(-1, 1); animation-timing-function: ease-in; }
  80% { opacity: 1; transform: translate(6.4px, 0px) scale(-1, 1); animation-timing-function: ease-out; }
  85.38% { opacity: 1; transform: translate(8px, 0px) scale(-0.2, 0.2); animation-timing-function: steps(1, end); }
  85.54% { opacity: 0; transform: translate(8px, 0px) scale(-0.2, 0.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv-playful .la-cctv-playful__cam, .la-cctv-playful .la-cctv-playful__led, .la-cctv-playful .la-cctv-playful__fx-mouse { animation: none !important; } }
`

export function CctvPlayfulIcon({ size = 24, animate, className, ...props }: CctvPlayfulIconProps) {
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
      className={`la-cctv-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cctv-playful__cam">
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
        <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        <path className="la-cctv-playful__led" d="M7 9h.01" />
      </g>
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
      <path d="M2 21v-4" />
      <g className="la-cctv-playful__fx-mouse">
        <path className="la-cctv-playful__fx-mouse-in" fill="currentColor" stroke="none" fillRule="evenodd" d="M5.5 22.5c.8-.9 1.4-1.5 2.1-1.9a1.35 1.35 0 1 1 2.6-.7c2.4-.5 4.3.9 4.3 3.5H6.2c-.7 0-1-.5-.7-.9zM7.3 22a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0z" />
        <path className="la-cctv-playful__fx-mouse-in" strokeWidth="1.1" d="M14 22.8c1.8.4 1.4-1.7 2.9-1.5" />
      </g>
    </svg>
  )
}

export default CctvPlayfulIcon
