import { useId, type SVGProps } from 'react'

export interface GraduationCapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Graduated! The cap is flung up in the air and turns right over against the sky, uncovering the beaming face that was under it
// and a shower of confetti, and drops back down on the head, over the eyes, with its tassel still swinging.
const css = `
.la-graduation-cap { overflow: visible; }
.la-graduation-cap .la-graduation-cap__cap { transform-box: view-box; transform-origin: 12px 12px; }
.la-graduation-cap .la-graduation-cap__tassel { transform-box: view-box; transform-origin: 22px 10px; }
.la-graduation-cap .la-graduation-cap__fx-face, .la-graduation-cap .la-graduation-cap__fx-confetti { opacity: 0; }
.la-graduation-cap .la-graduation-cap__fx-confetti-bit { transform-box: fill-box; transform-origin: center; }
.la-graduation-cap:hover .la-graduation-cap__cap, .la-graduation-cap.la-on .la-graduation-cap__cap { animation: la-graduation-cap-cap 1.35s both; }
.la-graduation-cap:hover .la-graduation-cap__fx-face, .la-graduation-cap.la-on .la-graduation-cap__fx-face { animation: la-graduation-cap-fx-face 1.35s both; }
.la-graduation-cap:hover .la-graduation-cap__tassel, .la-graduation-cap.la-on .la-graduation-cap__tassel { animation: la-graduation-cap-tassel 1.35s both; }
.la-graduation-cap:hover .la-graduation-cap__fx-confetti, .la-graduation-cap.la-on .la-graduation-cap__fx-confetti { animation: la-graduation-cap-fx-confetti 1.35s both; }
.la-graduation-cap:hover .la-graduation-cap__fx-confetti-bit, .la-graduation-cap.la-on .la-graduation-cap__fx-confetti-bit { animation: la-graduation-cap-fx-confetti-bit 1.35s both; }
@keyframes la-graduation-cap-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.15% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11% { transform: translateY(-8.6px) scale(.6) rotate(-230deg); animation-timing-function: linear; }
  44.44% { transform: translateY(-8.6px) scale(.6) rotate(-320deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.7% { transform: translateY(2.4px) rotate(-360deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.52% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.26% { transform: none; }
  100% { transform: none; }
}
@keyframes la-graduation-cap-fx-face {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8.15% { opacity: 1; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.44% { opacity: 1; transform: translateY(3px); animation-timing-function: linear; }
  63.7% { opacity: 1; transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.26% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-graduation-cap-tassel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.15% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.11% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.7% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.81% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.41% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-graduation-cap-fx-confetti {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.52% { opacity: 1; animation-timing-function: steps(1, end); }
  62.96% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-graduation-cap-fx-confetti-bit {
  0% { transform: translateY(6px) rotate(0deg); }
  18.52% { transform: translateY(5px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: translateY(-2px) rotate(90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.96% { transform: translateY(7px) rotate(250deg); }
  100% { transform: translateY(7px) rotate(250deg); }
}
@media (prefers-reduced-motion: reduce) { .la-graduation-cap .la-graduation-cap__cap, .la-graduation-cap .la-graduation-cap__fx-face, .la-graduation-cap .la-graduation-cap__tassel, .la-graduation-cap .la-graduation-cap__fx-confetti, .la-graduation-cap .la-graduation-cap__fx-confetti-bit { animation: none !important; } }
`

export function GraduationCapIcon({ size = 24, animate, className, ...props }: GraduationCapIconProps) {
  const uid = `la-graduation-cap-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-graduation-cap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-under`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-graduation-cap__cap" fill="#000" stroke="#000" strokeWidth={2.6}>
            <path d="M12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0l8.59-3.898a1 1 0 0 0-.019-1.838z" />
            <path strokeWidth={2} d="M6 10.5V16a6 3 0 0 0 12 0v-5.5z" />
          </g>
        </mask>
      </defs>
      <g className="la-graduation-cap__fx-confetti" stroke="none" fill="currentColor">
        <path className="la-graduation-cap__fx-confetti-bit" d="M1.5 9.5h3v2.2h-3z" />
        <path className="la-graduation-cap__fx-confetti-bit" d="M20 8h3v2.2h-3z" />
        <path className="la-graduation-cap__fx-confetti-bit" d="M.8 15.5h2.2v2.2H.8z" />
        <path className="la-graduation-cap__fx-confetti-bit" d="M20.6 14.5h2.2v2.2h-2.2z" />
      </g>
      <g mask={`url(#${uid}-under)`}>
        <g className="la-graduation-cap__fx-face">
          <circle className="la-graduation-cap__fx-face-head" cx="12" cy="13" r="6" />
          <path className="la-graduation-cap__fx-face-eyes" d="M9.9 11.6v.4M14.1 11.6v.4" />
          <path className="la-graduation-cap__fx-face-smile" fill="currentColor" stroke="none" d="M8.7 14h6.6a3.3 3.1 0 0 1-6.6 0z" />
        </g>
      </g>
      <g className="la-graduation-cap__cap">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path className="la-graduation-cap__tassel" d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </g>
    </svg>
  )
}

export default GraduationCapIcon
