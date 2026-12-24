import { type SVGProps, useId } from 'react'

export interface FaceAngryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Seeing red: the brows press down and the colour climbs up the face from the chin until the whole head is solid; it
// stays that way for a moment, then the colour goes down and the brows let go.
const css = `
.la-face-angry .la-face-angry__fx-rage { opacity: 0; }
.la-face-angry .la-face-angry__right { transform-box: view-box; transform-origin: 14px 11px; }
.la-face-angry .la-face-angry__left { transform-box: view-box; transform-origin: 10px 11px; }
.la-face-angry:hover .la-face-angry__right, .la-face-angry.la-on .la-face-angry__right { animation: la-face-angry-right 1.1s both; }
.la-face-angry:hover .la-face-angry__left, .la-face-angry.la-on .la-face-angry__left { animation: la-face-angry-left 1.1s both; }
.la-face-angry:hover .la-face-angry__level, .la-face-angry.la-on .la-face-angry__level { animation: la-face-angry-level 1.1s both; }
.la-face-angry:hover .la-face-angry__fx-rage, .la-face-angry.la-on .la-face-angry__fx-rage { animation: la-face-angry-fx-rage 1.1s both; }
@keyframes la-face-angry-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.82%, 60% { transform: translate(-0.5px, .5px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.18%, 100% { transform: none; }
}
@keyframes la-face-angry-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.82%, 60% { transform: translate(0.5px, .5px) rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.18%, 100% { transform: none; }
}
@keyframes la-face-angry-level {
  0%, 8.18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.73%, 58.18% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-face-angry-fx-rage {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.27%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-face-angry .la-face-angry__right, .la-face-angry .la-face-angry__left, .la-face-angry .la-face-angry__level, .la-face-angry .la-face-angry__fx-rage { animation: none !important; } }
`

export function FaceAngryIcon({ size = 24, animate, className, ...props }: FaceAngryIconProps) {
  const id = `la-face-angry-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-face-angry${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-face-angry__level" y="23" width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-face-angry__right">
              <path d="M17 10a5 5 0 0 0-3 1" />
              <path d="M15 12v-1.584" />
            </g>
            <g className="la-face-angry__left">
              <path d="M7 10a5 5 0 0 1 3 1" />
              <path d="M9 12v-1.584" />
            </g>
            <path d="M9 17a5 5 0 0 1 6.001 0" />
          </g>
        </mask>
        <mask id={`${id}-line`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-face-angry__level" y="23" width="24" height="24" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-line)`}>
        <g className="la-face-angry__right">
          <path d="M17 10a5 5 0 0 0-3 1" />
          <path d="M15 12v-1.584" />
        </g>
        <g className="la-face-angry__left">
          <path d="M7 10a5 5 0 0 1 3 1" />
          <path d="M9 12v-1.584" />
        </g>
        <path d="M9 17a5 5 0 0 1 6.001 0" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-face-angry__fx-rage" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default FaceAngryIcon
