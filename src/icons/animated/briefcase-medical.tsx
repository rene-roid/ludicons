import { type SVGProps, useId } from 'react'

export interface BriefcaseMedicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The handle is pushed down into the case and something shoots up out of the top in its place (shared by the
// briefcases). First aid: it is a big solid heart, and it beats, lub-dub, with the cross on the kit thumping along;
// then it drops back in and the handle comes up again.
const css = `
.la-briefcase-medical { overflow: visible; }
.la-briefcase-medical .la-briefcase-medical__fx-life, .la-briefcase-medical .la-briefcase-medical__fx-handle { opacity: 0; }
.la-briefcase-medical .la-briefcase-medical__fx-life-heart { transform-box: view-box; transform-origin: 12px 5px; }
.la-briefcase-medical .la-briefcase-medical__cross { transform-box: view-box; transform-origin: 12px 13px; }
.la-briefcase-medical:hover .la-briefcase-medical__case, .la-briefcase-medical.la-on .la-briefcase-medical__case { animation: la-briefcase-medical-case 1.15s both; }
.la-briefcase-medical:hover .la-briefcase-medical__fx-handle, .la-briefcase-medical.la-on .la-briefcase-medical__fx-handle { animation: la-briefcase-medical-fx-handle 1.15s both; }
.la-briefcase-medical:hover .la-briefcase-medical__handle, .la-briefcase-medical.la-on .la-briefcase-medical__handle { animation: la-briefcase-medical-handle 1.15s both; }
.la-briefcase-medical:hover .la-briefcase-medical__fx-life, .la-briefcase-medical.la-on .la-briefcase-medical__fx-life { animation: la-briefcase-medical-life 1.15s both; }
.la-briefcase-medical:hover .la-briefcase-medical__fx-life-heart, .la-briefcase-medical.la-on .la-briefcase-medical__fx-life-heart { animation: la-briefcase-medical-life-heart 1.15s both; }
.la-briefcase-medical:hover .la-briefcase-medical__cross, .la-briefcase-medical.la-on .la-briefcase-medical__cross { animation: la-briefcase-medical-cross 1.15s both; }
@keyframes la-briefcase-medical-case {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 62% { transform: translateY(2px); animation-timing-function: ease-out; }
  66.96% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-briefcase-medical-fx-handle {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 66% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-briefcase-medical-handle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-briefcase-medical-life {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 57.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.96% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-briefcase-medical-life-heart {
  0%, 33.04% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.52%, 100% { transform: none; }
}
@keyframes la-briefcase-medical-cross {
  0%, 33.04% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-medical .la-briefcase-medical__case, .la-briefcase-medical .la-briefcase-medical__fx-handle, .la-briefcase-medical .la-briefcase-medical__handle, .la-briefcase-medical .la-briefcase-medical__fx-life, .la-briefcase-medical .la-briefcase-medical__fx-life-heart, .la-briefcase-medical .la-briefcase-medical__cross { animation: none !important; } }
`

export function BriefcaseMedicalIcon({ size = 24, animate, className, ...props }: BriefcaseMedicalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-briefcase-medical-top-${uid}`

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
      className={`la-briefcase-medical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="M-2-16h28V6H-2z" />
        </clipPath>
      </defs>
      <g className="la-briefcase-medical__case">
        <g clipPath={`url(#${topId})`}>
          <g className="la-briefcase-medical__fx-life">
            <path className="la-briefcase-medical__fx-life-heart" fill="currentColor" d="M12 4.6 6.9-.5a3.2 3.2 0 0 1 4.5-4.5l.6.6.6-.6a3.2 3.2 0 0 1 4.5 4.5z" />
          </g>
          <path className="la-briefcase-medical__fx-handle" d="M16 9V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v5" />
        </g>
        <path className="la-briefcase-medical__handle" d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <g className="la-briefcase-medical__cross">
          <path d="M12 11v4" />
          <path d="M14 13h-4" />
        </g>
        <path d="M18 6v14" />
        <path d="M6 6v14" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseMedicalIcon
