import { useId, type SVGProps } from 'react'

export interface FaceGrinningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cracks up: the grin turns into helpless laughter, eyes squeezed shut, the mouth thrown wide open and going ha, ha, ha,
// ha with its tongue showing, while tears of joy spring off both cheeks. Then it gets its breath back, still grinning.
const css = `
.la-face-grinning { overflow: visible; }
.la-face-grinning .la-face-grinning__fx-joy, .la-face-grinning .la-face-grinning__fx-tears { opacity: 0; }
.la-face-grinning .la-face-grinning__fx-joy-jaw { transform-box: view-box; transform-origin: 12px 13px; }
.la-face-grinning .la-face-grinning__fx-tears-l { transform-box: view-box; transform-origin: 0.5px 8px; }
.la-face-grinning .la-face-grinning__fx-tears-r { transform-box: view-box; transform-origin: 23.5px 8px; }
.la-face-grinning:hover .la-face-grinning__face, .la-face-grinning.la-on .la-face-grinning__face { animation: la-face-grinning-face 1.25s both; }
.la-face-grinning:hover .la-face-grinning__calm, .la-face-grinning.la-on .la-face-grinning__calm { animation: la-face-grinning-calm 1.25s steps(1, end) both; }
.la-face-grinning:hover .la-face-grinning__fx-joy, .la-face-grinning.la-on .la-face-grinning__fx-joy { animation: la-face-grinning-fx-joy 1.25s steps(1, end) both; }
.la-face-grinning:hover .la-face-grinning__fx-joy-jaw, .la-face-grinning.la-on .la-face-grinning__fx-joy-jaw { animation: la-face-grinning-fx-joy-jaw 1.25s both; }
.la-face-grinning:hover .la-face-grinning__fx-tears, .la-face-grinning.la-on .la-face-grinning__fx-tears { animation: la-face-grinning-fx-tears 1.25s steps(1, end) both; }
.la-face-grinning:hover .la-face-grinning__fx-tears-l, .la-face-grinning.la-on .la-face-grinning__fx-tears-l { animation: la-face-grinning-fx-tears-l 1.25s both; }
.la-face-grinning:hover .la-face-grinning__fx-tears-r, .la-face-grinning.la-on .la-face-grinning__fx-tears-r { animation: la-face-grinning-fx-tears-r 1.25s both; }
@keyframes la-face-grinning-face {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.2% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.6% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.8% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.2% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.4% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.6% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.8% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76.8% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-face-grinning-calm {
  0% { opacity: 1; }
  12% { opacity: 0; }
  86.4%, 100% { opacity: 1; }
}
@keyframes la-face-grinning-fx-joy {
  0% { opacity: 0; }
  12% { opacity: 1; }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-face-grinning-fx-joy-jaw {
  0% { transform: scaleY(.5); animation-timing-function: steps(1, end); }
  12% { transform: scaleY(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.6% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.2% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.4% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.6% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.8% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: scaleY(.75); }
}
@keyframes la-face-grinning-fx-tears {
  0% { opacity: 0; }
  24% { opacity: 1; }
  52.8% { opacity: 0; }
  52.8% { opacity: 1; }
  79.2%, 100% { opacity: 0; }
}
@keyframes la-face-grinning-fx-tears-l {
  0% { transform: translate(0, 0) scale(.5); animation-timing-function: steps(1, end); }
  24% { transform: translate(0, 0) scale(.5); animation-timing-function: linear; }
  29.28% { transform: translate(-0.90px, -2.00px) rotate(30deg); animation-timing-function: linear; }
  34.56% { transform: translate(-1.80px, -2.40px) rotate(0deg); animation-timing-function: linear; }
  39.84% { transform: translate(-2.70px, -1.20px) rotate(-30deg); animation-timing-function: linear; }
  45.12% { transform: translate(-3.60px, 1.60px) rotate(-60deg); animation-timing-function: linear; }
  50.4% { transform: translate(-4.50px, 6.00px) rotate(-90deg) scale(.3); animation-timing-function: steps(1, end); }
  52.8% { transform: translate(0, 0) scale(.5); animation-timing-function: linear; }
  58.08% { transform: translate(-0.90px, -2.00px) rotate(30deg); animation-timing-function: linear; }
  63.36% { transform: translate(-1.80px, -2.40px) rotate(0deg); animation-timing-function: linear; }
  68.64% { transform: translate(-2.70px, -1.20px) rotate(-30deg); animation-timing-function: linear; }
  73.92% { transform: translate(-3.60px, 1.60px) rotate(-60deg); animation-timing-function: linear; }
  79.2%, 100% { transform: translate(-4.50px, 6.00px) rotate(-90deg) scale(.3); }
}
@keyframes la-face-grinning-fx-tears-r {
  0% { transform: translate(0, 0) scale(.5); animation-timing-function: steps(1, end); }
  24% { transform: translate(0, 0) scale(.5); animation-timing-function: linear; }
  29.28% { transform: translate(0.90px, -2.00px) rotate(-30deg); animation-timing-function: linear; }
  34.56% { transform: translate(1.80px, -2.40px) rotate(-0deg); animation-timing-function: linear; }
  39.84% { transform: translate(2.70px, -1.20px) rotate(30deg); animation-timing-function: linear; }
  45.12% { transform: translate(3.60px, 1.60px) rotate(60deg); animation-timing-function: linear; }
  50.4% { transform: translate(4.50px, 6.00px) rotate(90deg) scale(.3); animation-timing-function: steps(1, end); }
  52.8% { transform: translate(0, 0) scale(.5); animation-timing-function: linear; }
  58.08% { transform: translate(0.90px, -2.00px) rotate(-30deg); animation-timing-function: linear; }
  63.36% { transform: translate(1.80px, -2.40px) rotate(-0deg); animation-timing-function: linear; }
  68.64% { transform: translate(2.70px, -1.20px) rotate(30deg); animation-timing-function: linear; }
  73.92% { transform: translate(3.60px, 1.60px) rotate(60deg); animation-timing-function: linear; }
  79.2%, 100% { transform: translate(4.50px, 6.00px) rotate(90deg) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-face-grinning .la-face-grinning__face, .la-face-grinning .la-face-grinning__calm, .la-face-grinning .la-face-grinning__fx-joy, .la-face-grinning .la-face-grinning__fx-joy-jaw, .la-face-grinning .la-face-grinning__fx-tears, .la-face-grinning .la-face-grinning__fx-tears-l, .la-face-grinning .la-face-grinning__fx-tears-r { animation: none !important; } }
`

export function FaceGrinningIcon({ size = 24, animate, className, ...props }: FaceGrinningIconProps) {
  const id = `la-face-grinning-${useId().replace(/\W/g, '')}`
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
      className={`la-face-grinning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-tongue`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-face-grinning__fx-joy"><ellipse cx="12" cy="19.2" rx="2.9" ry="1.9" fill="#000" stroke="none" /></g>
        </mask>
      </defs>
      <g className="la-face-grinning__face">
        <g className="la-face-grinning__calm">
          <path d="M15 10V9" />
          <path d="M7.084 14.302a5.12 5.12 0 0 0 9.833 0 .24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302" />
          <path d="M9 10V9" />
        </g>
        <g className="la-face-grinning__fx-joy">
          <path className="la-face-grinning__fx-joy-art" d="M6.5 10q1.7-3.4 3.4 0M14.1 10q1.7-3.4 3.4 0" />
          <g className="la-face-grinning__fx-joy-jaw"><path className="la-face-grinning__fx-joy-jaw-art" mask={`url(#${id}-tongue)`} fill="currentColor" strokeWidth={1.2} d="M6.2 13.2h11.6c0 3.9-2.6 6-5.8 6s-5.8-2.1-5.8-6z" /></g>
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
      <g className="la-face-grinning__fx-tears" fill="currentColor" stroke="none">
        <path className="la-face-grinning__fx-tears-l" d="M-1 5.4C.6 7.4 1 8.2 1 9.1a2 2 0 0 1-4 0c0-.9.4-1.7 2-3.7z" />
        <path className="la-face-grinning__fx-tears-r" d="M25 5.4c1.6 2 2 2.8 2 3.7a2 2 0 0 1-4 0c0-.9.4-1.7 2-3.7z" />
      </g>
    </svg>
  )
}

export default FaceGrinningIcon
