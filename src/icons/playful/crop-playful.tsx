import { useId, type SVGProps } from 'react'

export interface CropPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The group photo: the crop frame opens up as wide as the picture, three friends pop up in it, and then the corners
// close in and the two at the sides are cut out: just me now. The last one drops out of the picture too.
const css = `
.la-crop-playful .la-crop-playful__fx-me, .la-crop-playful .la-crop-playful__fx-friend-l, .la-crop-playful .la-crop-playful__fx-friend-r { opacity: 0; }
.la-crop-playful .la-crop-playful__view { transform-box: view-box; transform-origin: 12px 12px; }
.la-crop-playful:hover .la-crop-playful__corner-a, .la-crop-playful.la-on .la-crop-playful__corner-a { animation: la-crop-playful-corner-a 1.1s both; }
.la-crop-playful:hover .la-crop-playful__corner-b, .la-crop-playful.la-on .la-crop-playful__corner-b { animation: la-crop-playful-corner-b 1.1s both; }
.la-crop-playful:hover .la-crop-playful__view, .la-crop-playful.la-on .la-crop-playful__view { animation: la-crop-playful-view 1.1s both; }
.la-crop-playful:hover .la-crop-playful__fx-me, .la-crop-playful.la-on .la-crop-playful__fx-me { animation: la-crop-playful-fx-me 1.1s both; }
.la-crop-playful:hover .la-crop-playful__fx-friend-l, .la-crop-playful.la-on .la-crop-playful__fx-friend-l { animation: la-crop-playful-fx-friend-l 1.1s both; }
.la-crop-playful:hover .la-crop-playful__fx-friend-r, .la-crop-playful.la-on .la-crop-playful__fx-friend-r { animation: la-crop-playful-fx-friend-r 1.1s both; }
@keyframes la-crop-playful-corner-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.09% { transform: translate(-4px, 4px); animation-timing-function: linear; }
  49.09% { transform: translate(-4px, 4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-crop-playful-corner-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.09% { transform: translate(4px, -4px); animation-timing-function: linear; }
  49.09% { transform: translate(4px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-crop-playful-view {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.09% { transform: scale(1.6667); animation-timing-function: linear; }
  49.09% { transform: scale(1.6667); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-crop-playful-fx-me {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  4.55% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.73% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.55% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  94.64% { opacity: 0; transform: translateY(12px); }
  100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-crop-playful-fx-friend-l {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  10.91% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.09% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61.82% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-crop-playful-fx-friend-r {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  16.36% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.55% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61.82% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: translateY(15px); }
}
@media (prefers-reduced-motion: reduce) { .la-crop-playful .la-crop-playful__corner-a, .la-crop-playful .la-crop-playful__corner-b, .la-crop-playful .la-crop-playful__view, .la-crop-playful .la-crop-playful__fx-me, .la-crop-playful .la-crop-playful__fx-friend-l, .la-crop-playful .la-crop-playful__fx-friend-r { animation: none !important; } }
`

export function CropPlayfulIcon({ size = 24, animate, className, ...props }: CropPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-crop-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-crop-playful-photo-${uid}`}><rect className="la-crop-playful__view" x="6" y="6" width="12" height="12" /></clipPath>
      </defs>
      <g clipPath={`url(#la-crop-playful-photo-${uid})`} fill="currentColor" stroke="none">
        <path className="la-crop-playful__fx-friend-l" d="M3.2 12.2a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM2 20v-2a2.6 2.6 0 0 1 2.6-2.6h.4a1.9 1.9 0 0 1 1.9 1.9V22H4a2 2 0 0 1-2-2z" />
        <path className="la-crop-playful__fx-friend-r" d="M17 12.2a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0zM22 20v-2a2.6 2.6 0 0 0-2.6-2.6H19a1.9 1.9 0 0 0-1.9 1.9V22H20a2 2 0 0 0 2-2z" />
        <path className="la-crop-playful__fx-me" d="M9.7 10.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0zM8.1 23v-6a3 3 0 0 1 3-3h1.8a3 3 0 0 1 3 3v6z" />
      </g>
      <path className="la-crop-playful__corner-a" d="M6 2v14a2 2 0 0 0 2 2h14" />
      <path className="la-crop-playful__corner-b" d="M18 22V8a2 2 0 0 0-2-2H2" />
    </svg>
  )
}

export default CropPlayfulIcon
