import { type SVGProps, useId } from 'react'

export interface LetterVIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// V is for vanilla: the V is an ice cream cone, and a fat scoop drops, splat, onto it; it is licked down in two
// licks, the cone is empty again and ready for the next one.
const css = `
.la-letter-v { overflow: visible; }
.la-letter-v .la-letter-v__fx-scoop { opacity: 0; transform-box: view-box; transform-origin: 12px 9px; }
.la-letter-v .la-letter-v__fx-lick-a { opacity: 0; }
.la-letter-v .la-letter-v__fx-lick-b { opacity: 0; }
.la-letter-v:hover .la-letter-v__fx-scoop, .la-letter-v.la-on .la-letter-v__fx-scoop { animation: la-letter-v-plop 1.25s both; }
.la-letter-v:hover .la-letter-v__cone, .la-letter-v.la-on .la-letter-v__cone { animation: la-letter-v-give 1.25s both; }
.la-letter-v:hover .la-letter-v__fx-lick-a, .la-letter-v.la-on .la-letter-v__fx-lick-a { animation: la-letter-v-lick-a 1.25s both; }
.la-letter-v:hover .la-letter-v__fx-lick-b, .la-letter-v.la-on .la-letter-v__fx-lick-b { animation: la-letter-v-lick-b 1.25s both; }
@keyframes la-letter-v-plop {
  0% { opacity: 0; transform: translate(0px, -15px); animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: translate(0px, -15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; transform: scale(1.08, 0.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-letter-v-give {
  0% { transform: none; animation-timing-function: linear; }
  23.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6% { transform: none; animation-timing-function: linear; }
  54.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { transform: none; animation-timing-function: linear; }
  73.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.6% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-v-lick-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; }
}
@keyframes la-letter-v-lick-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  73.6% { opacity: 1; animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-v .la-letter-v__fx-scoop, .la-letter-v .la-letter-v__cone, .la-letter-v .la-letter-v__fx-lick-a, .la-letter-v .la-letter-v__fx-lick-b { animation: none !important; } }
`

export function LetterVIcon({ size = 24, animate, className, ...props }: LetterVIconProps) {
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
      className={`la-letter-v${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-v-licked-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g fill="#000" stroke="none">
            <path className="la-letter-v__fx-lick-a" fillRule="evenodd" d="M1-8h22v21H1zM7.7 7.6a4.3 4.3 0 1 0 8.6 0 4.3 4.3 0 1 0-8.6 0z" />
            <path className="la-letter-v__fx-lick-b" d="M1-8h22v20H1z" />
          </g>
        </mask>
      </defs>
      <g className="la-letter-v__cone">
        <path d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
        <g mask={`url(#la-letter-v-licked-${uid})`}>
          <path className="la-letter-v__fx-scoop" fill="currentColor" stroke="none" d="M12 .8c4.7 0 8 3 8 6.7 0 1.7-.8 2.9-2.1 2.9-1 0-1.5-.6-2-.6-.6 0-1 1.7-2.2 1.7-1.1 0-1.3-1.2-2-1.2s-1 .7-1.9.7-1.2-1.1-1.9-1.1-1 .5-1.8.5C4.8 10.4 4 9.2 4 7.5 4 3.8 7.3.8 12 .8z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterVIcon
