import { type SVGProps, useId } from 'react'

export interface UniversityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Graduation day: the clock and the door turn solid into a graduate with a mortarboard on; the cap is tossed up over
// the roof, turning over in the air, and is caught again on the head, which gives under it, and then it is the clock
// and the door again.
const css = `
.la-university { overflow: visible; }
.la-university .la-university__fx-head { opacity: 0; }
.la-university .la-university__fx-body { opacity: 0; }
.la-university .la-university__fx-cap { opacity: 0; }
.la-university .la-university__fx-cap, .la-university .la-university__gap { transform-box: view-box; transform-origin: 12px 6.9px; }
.la-university .la-university__fx-gapshow { opacity: 0; }
.la-university:hover .la-university__fx-head, .la-university.la-on .la-university__fx-head { animation: la-university-head-show 1.3s both, la-university-nod 1.3s both; }
.la-university:hover .la-university__fx-body, .la-university.la-on .la-university__fx-body { animation: la-university-body-show 1.3s both; }
.la-university:hover .la-university__fx-cap, .la-university.la-on .la-university__fx-cap { animation: la-university-cap-show 1.3s both, la-university-toss 1.3s both; }
.la-university:hover .la-university__gap, .la-university.la-on .la-university__gap { animation: la-university-toss 1.3s both; }
.la-university:hover .la-university__fx-gapshow, .la-university.la-on .la-university__fx-gapshow { animation: la-university-gap-show 1.3s both; }
@keyframes la-university-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; animation-timing-function: steps(1, end); }
  90.77%, 100% { opacity: 0; }
}
@keyframes la-university-body-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; animation-timing-function: steps(1, end); }
  90.77%, 100% { opacity: 0; }
}
@keyframes la-university-cap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; animation-timing-function: steps(1, end); }
  90.77%, 100% { opacity: 0; }
}
@keyframes la-university-toss {
  0% { transform: none; animation-timing-function: linear; }
  17.69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  38.46% { transform: translateY(-8.8px) rotate(150deg); animation-timing-function: linear; }
  47.69% { transform: translateY(-8.8px) rotate(210deg); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  61.54% { transform: translateY(0px) rotate(360deg); animation-timing-function: steps(1, end); }
  61.62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.85%, 100% { transform: none; }
}
@keyframes la-university-gap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; animation-timing-function: steps(1, end); }
  90.77%, 100% { opacity: 0; }
}
@keyframes la-university-nod {
  0% { transform: none; animation-timing-function: linear; }
  17.69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.31% { transform: none; animation-timing-function: linear; }
  61.54% { transform: none; animation-timing-function: steps(1, end); }
  61.62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-university .la-university__fx-head, .la-university .la-university__fx-body, .la-university .la-university__fx-cap, .la-university .la-university__gap, .la-university .la-university__fx-gapshow { animation: none !important; } }
`

export function UniversityIcon({ size = 24, animate, className, ...props }: UniversityIconProps) {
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
      className={`la-university${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-university-sky-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-university__fx-gapshow">
            <path className="la-university__gap" fill="#000" stroke="#000" strokeWidth="1.8" d="M12 4.4 17 6.7 12 9 7 6.7z" />
          </g>
        </mask>
      </defs>
      <path className="la-university__fx-body" fill="currentColor" stroke="none" d="M9 21.5V18a3 3 0 0 1 6 0v3.5z" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M18 12h.01" />
      <path d="M18 16h.01" />
      <g mask={`url(#la-university-sky-${uid})`}>
        <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" />
        <circle cx="12" cy="10" r="2" />
      </g>
      <path d="M6 12h.01" />
      <path d="M6 16h.01" />
      <g mask={`url(#la-university-sky-${uid})`}>
        <circle className="la-university__fx-head" cx="12" cy="10" r="3" fill="currentColor" stroke="none" />
      </g>
      <path className="la-university__fx-cap" fill="currentColor" stroke="currentColor" strokeWidth=".6" d="M12 4.4 17 6.7 12 9 7 6.7zM15.9 7.3v3.2" />
    </svg>
  )
}

export default UniversityIcon
