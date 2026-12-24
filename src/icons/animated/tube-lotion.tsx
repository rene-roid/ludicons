import { type SVGProps, useId } from 'react'

export interface TubeLotionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed: the cap drops off, the tube fills with cream and is squeezed in at the waist twice, and each squeeze
// pushes a fat drop out and the cream down; then the cap is pushed back on.
const css = `
.la-tube-lotion { overflow: visible; }
.la-tube-lotion .la-tube-lotion__fx-cream { opacity: 0; }
.la-tube-lotion .la-tube-lotion__cap { transform-box: view-box; transform-origin: 12px 20px; }
.la-tube-lotion .la-tube-lotion__fx-drop-a { opacity: 0; transform-box: view-box; transform-origin: 12px 19px; }
.la-tube-lotion .la-tube-lotion__fx-drop-b { opacity: 0; transform-box: view-box; transform-origin: 12px 19px; }
.la-tube-lotion:hover .la-tube-lotion__tube, .la-tube-lotion.la-on .la-tube-lotion__tube { animation: la-tube-lotion-squeeze 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__level, .la-tube-lotion.la-on .la-tube-lotion__level { animation: la-tube-lotion-level 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-cream, .la-tube-lotion.la-on .la-tube-lotion__fx-cream { animation: la-tube-lotion-cream 1.2s both, la-tube-lotion-cream-show 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__fill, .la-tube-lotion.la-on .la-tube-lotion__fill { animation: la-tube-lotion-fill 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__cap, .la-tube-lotion.la-on .la-tube-lotion__cap { animation: la-tube-lotion-cap 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-drop-a, .la-tube-lotion.la-on .la-tube-lotion__fx-drop-a { animation: la-tube-lotion-drop-a 1.2s both; }
.la-tube-lotion:hover .la-tube-lotion__fx-drop-b, .la-tube-lotion.la-on .la-tube-lotion__fx-drop-b { animation: la-tube-lotion-drop-b 1.2s both; }
@keyframes la-tube-lotion-squeeze {
  0% { d: path("M17 2C17.76 2 18.45 2.43 18.79 3.11C19.13 3.78 19.05 4.59 18.6 5.2C17.56 6.58 17 8.27 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16C7 14 7 12 7 10C7 8.27 6.44 6.58 5.4 5.2C4.95 4.59 4.87 3.78 5.21 3.11C5.55 2.43 6.24 2 7 2Z"); animation-timing-function: linear; }
  27.5% { d: path("M17 2C17.76 2 18.45 2.43 18.79 3.11C19.13 3.78 19.05 4.59 18.6 5.2C17.56 6.58 17 8.27 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16C7 14 7 12 7 10C7 8.27 6.44 6.58 5.4 5.2C4.95 4.59 4.87 3.78 5.21 3.11C5.55 2.43 6.24 2 7 2Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { d: path("M16.98 2C17.74 2 18.42 2.43 18.72 3.11C19 3.78 18.83 4.59 18.28 5.2C16.95 6.58 15.92 8.27 15.44 10C15.44 12 16.01 14 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16C7.99 14 8.56 12 8.56 10C8.08 8.27 7.05 6.58 5.72 5.2C5.17 4.59 5 3.78 5.28 3.11C5.58 2.43 6.26 2 7.02 2Z"); animation-timing-function: linear; }
  40.83% { d: path("M16.98 2C17.74 2 18.42 2.43 18.72 3.11C19 3.78 18.83 4.59 18.28 5.2C16.95 6.58 15.92 8.27 15.44 10C15.44 12 16.01 14 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16C7.99 14 8.56 12 8.56 10C8.08 8.27 7.05 6.58 5.72 5.2C5.17 4.59 5 3.78 5.28 3.11C5.58 2.43 6.26 2 7.02 2Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { d: path("M17 2C17.76 2 18.45 2.43 18.79 3.11C19.13 3.78 19.05 4.59 18.6 5.2C17.56 6.58 17 8.27 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16C7 14 7 12 7 10C7 8.27 6.44 6.58 5.4 5.2C4.95 4.59 4.87 3.78 5.21 3.11C5.55 2.43 6.24 2 7 2Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5% { d: path("M16.98 2C17.74 2 18.42 2.43 18.72 3.11C19 3.78 18.83 4.59 18.28 5.2C16.95 6.58 15.92 8.27 15.44 10C15.44 12 16.01 14 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16C7.99 14 8.56 12 8.56 10C8.08 8.27 7.05 6.58 5.72 5.2C5.17 4.59 5 3.78 5.28 3.11C5.58 2.43 6.26 2 7.02 2Z"); animation-timing-function: linear; }
  63.33% { d: path("M16.98 2C17.74 2 18.42 2.43 18.72 3.11C19 3.78 18.83 4.59 18.28 5.2C16.95 6.58 15.92 8.27 15.44 10C15.44 12 16.01 14 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16C7.99 14 8.56 12 8.56 10C8.08 8.27 7.05 6.58 5.72 5.2C5.17 4.59 5 3.78 5.28 3.11C5.58 2.43 6.26 2 7.02 2Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33%, 100% { d: path("M17 2C17.76 2 18.45 2.43 18.79 3.11C19.13 3.78 19.05 4.59 18.6 5.2C17.56 6.58 17 8.27 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16C7 14 7 12 7 10C7 8.27 6.44 6.58 5.4 5.2C4.95 4.59 4.87 3.78 5.21 3.11C5.55 2.43 6.24 2 7 2Z"); }
}
@keyframes la-tube-lotion-level {
  0% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10"); animation-timing-function: linear; }
  27.5% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { d: path("M8.62 11.6C9.72 10.93 10.93 10.93 12 11.6C13.12 12.27 14.38 12.27 15.38 11.6"); animation-timing-function: linear; }
  40.83% { d: path("M8.62 11.6C9.72 10.93 10.93 10.93 12 11.6C13.12 12.27 14.38 12.27 15.38 11.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { d: path("M7 11.6C8.6 10.93 10.4 10.93 12 11.6C13.6 12.27 15.4 12.27 17 11.6"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5% { d: path("M8.12 13.6C9.51 12.93 10.83 12.93 12 13.6C13.31 14.27 14.79 14.27 15.88 13.6"); animation-timing-function: linear; }
  63.33% { d: path("M8.12 13.6C9.51 12.93 10.83 12.93 12 13.6C13.31 14.27 14.79 14.27 15.88 13.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { d: path("M7 13.6C8.6 12.93 10.4 12.93 12 13.6C13.6 14.27 15.4 14.27 17 13.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10"); }
}
@keyframes la-tube-lotion-cream {
  0% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16Z"); animation-timing-function: linear; }
  27.5% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { d: path("M8.62 11.6C9.72 10.93 10.93 10.93 12 11.6C13.12 12.27 14.38 12.27 15.38 11.6C15.7 13.07 16.19 14.53 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16Z"); animation-timing-function: linear; }
  40.83% { d: path("M8.62 11.6C9.72 10.93 10.93 10.93 12 11.6C13.12 12.27 14.38 12.27 15.38 11.6C15.7 13.07 16.19 14.53 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { d: path("M7 11.6C8.6 10.93 10.4 10.93 12 11.6C13.6 12.27 15.4 12.27 17 11.6C17 13.07 17 14.53 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5% { d: path("M8.12 13.6C9.51 12.93 10.83 12.93 12 13.6C13.31 14.27 14.79 14.27 15.88 13.6C16.14 14.4 16.39 15.2 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16Z"); animation-timing-function: linear; }
  63.33% { d: path("M8.12 13.6C9.51 12.93 10.83 12.93 12 13.6C13.31 14.27 14.79 14.27 15.88 13.6C16.14 14.4 16.39 15.2 16.6 16C16.8 17.1 16.02 18 14.94 18C12.98 18 11.02 18 9.06 18C7.98 18 7.2 17.1 7.4 16Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { d: path("M7 13.6C8.6 12.93 10.4 12.93 12 13.6C13.6 14.27 15.4 14.27 17 13.6C17 14.4 17 15.2 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { d: path("M7 10C8.6 9.33 10.4 9.33 12 10C13.6 10.67 15.4 10.67 17 10C17 12 17 14 17 16C17 17.1 16.1 18 15 18C13 18 11 18 9 18C7.9 18 7 17.1 7 16Z"); }
}
@keyframes la-tube-lotion-cream-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; }
}
@keyframes la-tube-lotion-fill {
  0% { transform: translate(0px, 9px); animation-timing-function: linear; }
  5% { transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: none; animation-timing-function: linear; }
  83.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5% { transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  98.17%, 100% { transform: none; }
}
@keyframes la-tube-lotion-cap {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { opacity: 1; transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(-5px, 11px) rotate(-70deg) scale(0.6); animation-timing-function: steps(1, end); }
  20.08% { opacity: 0; transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  71.67% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { opacity: 1; transform: none; }
}
@keyframes la-tube-lotion-drop-a {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.5% { opacity: 1; transform: translate(0px, 8px) scale(0.55); animation-timing-function: steps(1, end); }
  52.58%, 100% { opacity: 0; transform: translate(0px, 8px) scale(0.55); }
}
@keyframes la-tube-lotion-drop-b {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { opacity: 1; transform: translate(0px, 8px) scale(0.55); animation-timing-function: steps(1, end); }
  74.25%, 100% { opacity: 0; transform: translate(0px, 8px) scale(0.55); }
}
@media (prefers-reduced-motion: reduce) { .la-tube-lotion .la-tube-lotion__tube, .la-tube-lotion .la-tube-lotion__level, .la-tube-lotion .la-tube-lotion__fx-cream, .la-tube-lotion .la-tube-lotion__fill, .la-tube-lotion .la-tube-lotion__cap, .la-tube-lotion .la-tube-lotion__fx-drop-a, .la-tube-lotion .la-tube-lotion__fx-drop-b { animation: none !important; } }
`

export function TubeLotionIcon({ size = 24, animate, className, ...props }: TubeLotionIconProps) {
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
      className={`la-tube-lotion${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tube-lotion-fill-${uid}`}>
          <rect className="la-tube-lotion__fill" x="4" y="9" width="16" height="10" />
        </clipPath>
      </defs>
      <path className="la-tube-lotion__cap" d="M15 18v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3" />
      <g clipPath={`url(#la-tube-lotion-fill-${uid})`}>
        <path className="la-tube-lotion__fx-cream" fill="currentColor" stroke="none" d="M7 10a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
      </g>
      <path className="la-tube-lotion__tube" d="M17 2a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6a8 8 0 0 0-1.6-4.8A2 2 0 0 1 7 2z" />
      <path className="la-tube-lotion__level" d="M7 10a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
      <path className="la-tube-lotion__fx-drop-a" fill="currentColor" stroke="none" d="M12 18.6c1 1.7 2.9 2.6 2.9 4.6a2.9 2.9 0 0 1-5.8 0c0-2 1.9-2.9 2.9-4.6z" />
      <path className="la-tube-lotion__fx-drop-b" fill="currentColor" stroke="none" d="M12 18.6c1 1.7 2.9 2.6 2.9 4.6a2.9 2.9 0 0 1-5.8 0c0-2 1.9-2.9 2.9-4.6z" />
    </svg>
  )
}

export default TubeLotionIcon
