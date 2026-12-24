import { type SVGProps, useId } from 'react'

export interface MailXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Torn up: the flap swings open and the letter pops up; the X is struck, one stroke and then the other, and each one
// rips the letter from corner to corner until nothing is left of it, and the flap comes down shut.
const css = `
.la-mail-x .la-mail-x__fx-halo, .la-mail-x .la-mail-x__fx-crown, .la-mail-x .la-mail-x__fx-letter { opacity: 0; }
.la-mail-x:hover .la-mail-x__rise, .la-mail-x.la-on .la-mail-x__rise { animation: la-mail-x-rise 1.12s both; }
.la-mail-x:hover .la-mail-x__fx-letter, .la-mail-x.la-on .la-mail-x__fx-letter { animation: la-mail-x-show-letter 1.12s both; }
.la-mail-x:hover .la-mail-x__fx-halo, .la-mail-x.la-on .la-mail-x__fx-halo { animation: la-mail-x-show-halo 1.12s both; }
.la-mail-x:hover .la-mail-x__fx-crown, .la-mail-x.la-on .la-mail-x__fx-crown { animation: la-mail-x-show-crown 1.12s both; }
.la-mail-x:hover .la-mail-x__rip-a, .la-mail-x.la-on .la-mail-x__rip-a { animation: la-mail-x-rip-a 1.12s both; }
.la-mail-x:hover .la-mail-x__rip-b, .la-mail-x.la-on .la-mail-x__rip-b { animation: la-mail-x-rip-b 1.12s both; }
.la-mail-x:hover .la-mail-x__a, .la-mail-x.la-on .la-mail-x__a { animation: la-mail-x-a 1.12s both; }
.la-mail-x:hover .la-mail-x__b, .la-mail-x.la-on .la-mail-x__b { animation: la-mail-x-b 1.12s both; }
.la-mail-x .la-mail-x__fx-halo, .la-mail-x .la-mail-x__fx-crown { transform-box: view-box; transform-origin: 12px 8px; }
.la-mail-x .la-mail-x__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-x .la-mail-x__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-x:hover .la-mail-x__fx-lid, .la-mail-x.la-on .la-mail-x__fx-lid { animation: la-mail-x-lid 1.12s both; }
.la-mail-x:hover .la-mail-x__fx-fold, .la-mail-x.la-on .la-mail-x__fx-fold { animation: la-mail-x-fold 1.12s both; }
@keyframes la-mail-x-lid {
  0%, 2.4% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-x-fold {
  0%, 2.4% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-x-rise {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  15.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6%, 100% { transform: none; }
}
@keyframes la-mail-x-show-letter {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  64.8%, 100% { opacity: 0; }
}
@keyframes la-mail-x-show-halo {
  0%, 15.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-mail-x-show-crown {
  0%, 15.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-mail-x-rip-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 1.8px; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 1.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 1.8px; animation-timing-function: linear; }
  55.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 1.8px; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  64.8%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 13px; }
}
@keyframes la-mail-x-rip-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 1.8px; animation-timing-function: steps(1, end); }
  45.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 1.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 1.8px; animation-timing-function: linear; }
  55.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 1.8px; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  64.8%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 13px; }
}
@keyframes la-mail-x-a {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { stroke-dasharray: 1.05 2; stroke-dashoffset: .65; animation-timing-function: linear; }
  35.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: .65; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.6%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-mail-x-b {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: .65; animation-timing-function: linear; }
  45.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: .65; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-x .la-mail-x__rise, .la-mail-x .la-mail-x__fx-letter, .la-mail-x .la-mail-x__fx-halo, .la-mail-x .la-mail-x__fx-crown, .la-mail-x .la-mail-x__rip-a, .la-mail-x .la-mail-x__rip-b, .la-mail-x .la-mail-x__a, .la-mail-x .la-mail-x__b, .la-mail-x .la-mail-x__fx-lid, .la-mail-x .la-mail-x__fx-fold { animation: none !important; } }
`

export function MailXIcon({ size = 24, animate, className, ...props }: MailXIconProps) {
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
      className={`la-mail-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-x-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-x__fx-fold" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-x-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-x-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-x__rise">
            <path className="la-mail-x__fx-halo" fill="#000" stroke="#000" strokeWidth="2.4" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
          </g>
          <path className="la-mail-x__fx-crown" fill="#000" stroke="none" d="M7 0h10v4H7z" />
        </mask>
        <mask id={`la-mail-x-rips-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-x__rip-a" pathLength={1} stroke="#000" d="M17.5 1 6.5 12.5" />
          <path className="la-mail-x__rip-b" pathLength={1} stroke="#000" d="m6.5 1 11 11.5" />
        </mask>
        <clipPath id={`la-mail-x-lid-${uid}`}>
          <path className="la-mail-x__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#la-mail-x-mouth-${uid})`}>
          <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <g mask={`url(#la-mail-x-halo-${uid})`}>
          <g clipPath={`url(#la-mail-x-lid-${uid})`}>
            <path className="la-mail-x__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
          </g>
        </g>
        <g clipPath={`url(#la-mail-x-pocket-${uid})`}>
          <g mask={`url(#la-mail-x-rips-${uid})`}>
            <g className="la-mail-x__rise">
              <path className="la-mail-x__fx-letter" fill="currentColor" stroke="none" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-mail-x__a" pathLength={1} d="m21.5 16.5-5 5" />
      <path className="la-mail-x__b" pathLength={1} d="m16.5 16.5 5 5" />
    </svg>
  )
}

export default MailXIcon
