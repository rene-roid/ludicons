import { type SVGProps, useId } from 'react'

export interface MailboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You have got mail: the little door drops open on the dark inside, a white letter falls in with a thump and the
// flag swings up onto the roof; the letter is taken, the flag goes down and the door is shut.
const css = `
.la-mailbox .la-mailbox__flag { transform-box: view-box; transform-origin: 15px 9px; }
.la-mailbox .la-mailbox__fx-dark { opacity: 0; }
.la-mailbox:hover .la-mailbox__box, .la-mailbox.la-on .la-mailbox__box { animation: la-mailbox-box 1.3s both; }
.la-mailbox:hover .la-mailbox__door, .la-mailbox.la-on .la-mailbox__door { animation: la-mailbox-door 1.3s both; }
.la-mailbox:hover .la-mailbox__handle, .la-mailbox.la-on .la-mailbox__handle { animation: la-mailbox-handle 1.3s both; }
.la-mailbox:hover .la-mailbox__fx-dark, .la-mailbox.la-on .la-mailbox__fx-dark { animation: la-mailbox-show-dark 1.3s both; }
.la-mailbox:hover .la-mailbox__post, .la-mailbox.la-on .la-mailbox__post { animation: la-mailbox-post 1.3s both; }
.la-mailbox:hover .la-mailbox__flag, .la-mailbox.la-on .la-mailbox__flag { animation: la-mailbox-flag 1.3s both; }
@keyframes la-mailbox-box {
  0% { transform: none; animation-timing-function: linear; }
  30.769% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.615% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.692%, 100% { transform: none; }
}
@keyframes la-mailbox-door {
  0% { transform: translateY(-15px); animation-timing-function: linear; }
  2.308% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.615% { transform: none; animation-timing-function: linear; }
  77.692% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.769% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  93.846%, 100% { transform: none; }
}
@keyframes la-mailbox-handle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.923% { opacity: 0; animation-timing-function: steps(1, end); }
  85.385%, 100% { opacity: 1; }
}
@keyframes la-mailbox-show-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.308% { opacity: 1; animation-timing-function: steps(1, end); }
  90.769%, 100% { opacity: 0; }
}
@keyframes la-mailbox-post {
  0% { transform: translateY(-11px); animation-timing-function: linear; }
  17.692% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.538% { transform: none; animation-timing-function: linear; }
  66.154% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.154% { transform: translateX(-9px); animation-timing-function: steps(1, end); }
  79.231%, 100% { transform: none; }
}
@keyframes la-mailbox-flag {
  0% { transform: none; animation-timing-function: linear; }
  33.077% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.923% { transform: translateY(-3.6px) rotate(-90deg) scale(1.25); animation-timing-function: linear; }
  65.385% { transform: translateY(-3.6px) rotate(-90deg) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.462%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mailbox .la-mailbox__box, .la-mailbox .la-mailbox__door, .la-mailbox .la-mailbox__handle, .la-mailbox .la-mailbox__fx-dark, .la-mailbox .la-mailbox__post, .la-mailbox .la-mailbox__flag { animation: none !important; } }
`

export function MailboxIcon({ size = 24, animate, className, ...props }: MailboxIconProps) {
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
      className={`la-mailbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-mailbox-door-${uid}`}>
          <path className="la-mailbox__door" d="M0 4h12v16H0z" />
        </clipPath>
        <mask id={`la-mailbox-post-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mailbox__post">
            <path fill="#000" stroke="none" d="M3.7 10.6h5.6v5H3.7z" />
            <path stroke="#fff" strokeWidth="1.1" d="m3.6 11 2.9 2.4L9.4 11" />
          </g>
        </mask>
      </defs>
      <g className="la-mailbox__box">
        <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4z" />
        <path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2" />
        <line className="la-mailbox__handle" x1="6" x2="7" y1="10" y2="10" />
        <polyline className="la-mailbox__flag" points="15,9 18,9 18,11" />
        <g mask={`url(#la-mailbox-post-${uid})`}>
          <g clipPath={`url(#la-mailbox-door-${uid})`}>
            <path className="la-mailbox__fx-dark" fill="currentColor" d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MailboxIcon
