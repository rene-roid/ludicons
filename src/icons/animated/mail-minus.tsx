import { type SVGProps, useId } from 'react'

export interface MailMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the flap swings open and the letter pops up; the minus jabs at it and strikes it through from side to
// side, the cut widens until nothing is left of the letter, and the flap comes down shut. Same letter as mail-x.
const css = `
.la-mail-minus .la-mail-minus__fx-halo, .la-mail-minus .la-mail-minus__fx-crown, .la-mail-minus .la-mail-minus__fx-letter { opacity: 0; }
.la-mail-minus:hover .la-mail-minus__rise, .la-mail-minus.la-on .la-mail-minus__rise { animation: la-mail-minus-rise 1.12s both; }
.la-mail-minus:hover .la-mail-minus__fx-letter, .la-mail-minus.la-on .la-mail-minus__fx-letter { animation: la-mail-minus-show-letter 1.12s both; }
.la-mail-minus:hover .la-mail-minus__fx-halo, .la-mail-minus.la-on .la-mail-minus__fx-halo { animation: la-mail-minus-show-halo 1.12s both; }
.la-mail-minus:hover .la-mail-minus__fx-crown, .la-mail-minus.la-on .la-mail-minus__fx-crown { animation: la-mail-minus-show-crown 1.12s both; }
.la-mail-minus:hover .la-mail-minus__rip-a, .la-mail-minus.la-on .la-mail-minus__rip-a { animation: la-mail-minus-rip-a 1.12s both; }
.la-mail-minus:hover .la-mail-minus__a, .la-mail-minus.la-on .la-mail-minus__a { animation: la-mail-minus-a 1.12s both; }
.la-mail-minus .la-mail-minus__fx-halo, .la-mail-minus .la-mail-minus__fx-crown { transform-box: view-box; transform-origin: 12px 8px; }
.la-mail-minus .la-mail-minus__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-minus .la-mail-minus__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-minus:hover .la-mail-minus__fx-lid, .la-mail-minus.la-on .la-mail-minus__fx-lid { animation: la-mail-minus-lid 1.12s both; }
.la-mail-minus:hover .la-mail-minus__fx-fold, .la-mail-minus.la-on .la-mail-minus__fx-fold { animation: la-mail-minus-fold 1.12s both; }
@keyframes la-mail-minus-lid {
  0%, 2.4% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-minus-fold {
  0%, 2.4% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-minus-rise {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  15.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6%, 100% { transform: none; }
}
@keyframes la-mail-minus-show-letter {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  64.8%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-show-halo {
  0%, 15.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-mail-minus-show-crown {
  0%, 15.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-mail-minus-rip-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 2px; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
  55.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  64.8%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 14px; }
}
@keyframes la-mail-minus-a {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.6% { transform: translateX(-1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-minus .la-mail-minus__rise, .la-mail-minus .la-mail-minus__fx-letter, .la-mail-minus .la-mail-minus__fx-halo, .la-mail-minus .la-mail-minus__fx-crown, .la-mail-minus .la-mail-minus__rip-a, .la-mail-minus .la-mail-minus__a, .la-mail-minus .la-mail-minus__fx-lid, .la-mail-minus .la-mail-minus__fx-fold { animation: none !important; } }
`

export function MailMinusIcon({ size = 24, animate, className, ...props }: MailMinusIconProps) {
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
      className={`la-mail-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-minus-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-minus__fx-fold" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-minus-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-minus-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-minus__rise">
            <path className="la-mail-minus__fx-halo" fill="#000" stroke="#000" strokeWidth="2.4" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
          </g>
          <path className="la-mail-minus__fx-crown" fill="#000" stroke="none" d="M7 0h10v4H7z" />
        </mask>
        <mask id={`la-mail-minus-rips-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-minus__rip-a" pathLength={1} stroke="#000" d="M18.5 6.6h-13" />
        </mask>
        <clipPath id={`la-mail-minus-lid-${uid}`}>
          <path className="la-mail-minus__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#la-mail-minus-mouth-${uid})`}>
          <path d="M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <g mask={`url(#la-mail-minus-halo-${uid})`}>
          <g clipPath={`url(#la-mail-minus-lid-${uid})`}>
            <path className="la-mail-minus__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
          </g>
        </g>
        <g clipPath={`url(#la-mail-minus-pocket-${uid})`}>
          <g mask={`url(#la-mail-minus-rips-${uid})`}>
            <g className="la-mail-minus__rise">
              <path className="la-mail-minus__fx-letter" fill="currentColor" stroke="none" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-mail-minus__a" d="M16 19h6" />
    </svg>
  )
}

export default MailMinusIcon
