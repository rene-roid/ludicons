import { type SVGProps, useId } from 'react'

export interface MailPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the flap swings open and a new letter pops up out of the envelope; the plus is pressed and appears on the
// letter in white, stroke by stroke; then the letter is packed in and the flap comes down shut. Same letter as mail-x.
const css = `
.la-mail-plus .la-mail-plus__fx-halo, .la-mail-plus .la-mail-plus__fx-crown, .la-mail-plus .la-mail-plus__fx-letter { opacity: 0; }
.la-mail-plus:hover .la-mail-plus__rise, .la-mail-plus.la-on .la-mail-plus__rise { animation: la-mail-plus-rise 1.12s both; }
.la-mail-plus:hover .la-mail-plus__fx-letter, .la-mail-plus.la-on .la-mail-plus__fx-letter { animation: la-mail-plus-show-letter 1.12s both; }
.la-mail-plus:hover .la-mail-plus__fx-halo, .la-mail-plus.la-on .la-mail-plus__fx-halo { animation: la-mail-plus-show-halo 1.12s both; }
.la-mail-plus:hover .la-mail-plus__fx-crown, .la-mail-plus.la-on .la-mail-plus__fx-crown { animation: la-mail-plus-show-crown 1.12s both; }
.la-mail-plus:hover .la-mail-plus__rip-a, .la-mail-plus.la-on .la-mail-plus__rip-a { animation: la-mail-plus-rip-a 1.12s both; }
.la-mail-plus:hover .la-mail-plus__rip-b, .la-mail-plus.la-on .la-mail-plus__rip-b { animation: la-mail-plus-rip-b 1.12s both; }
.la-mail-plus:hover .la-mail-plus__a, .la-mail-plus.la-on .la-mail-plus__a { animation: la-mail-plus-a 1.12s both; }
.la-mail-plus .la-mail-plus__a { transform-box: view-box; transform-origin: 19px 19px; }
.la-mail-plus .la-mail-plus__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-plus .la-mail-plus__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-plus:hover .la-mail-plus__fx-lid, .la-mail-plus.la-on .la-mail-plus__fx-lid { animation: la-mail-plus-lid 1.12s both; }
.la-mail-plus:hover .la-mail-plus__fx-fold, .la-mail-plus.la-on .la-mail-plus__fx-fold { animation: la-mail-plus-fold 1.12s both; }
@keyframes la-mail-plus-lid {
  0%, 2.4% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-plus-fold {
  0%, 2.4% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.4%, 64.8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  84%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-plus-rise {
  0%, 15.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6%, 57% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  71% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  72%, 100% { transform: none; }
}
@keyframes la-mail-plus-show-letter {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  71%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-show-halo {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  71%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-show-crown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-rip-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  33.5% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-mail-plus-rip-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  39% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-mail-plus-a {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.5% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-plus .la-mail-plus__rise, .la-mail-plus .la-mail-plus__fx-letter, .la-mail-plus .la-mail-plus__fx-halo, .la-mail-plus .la-mail-plus__fx-crown, .la-mail-plus .la-mail-plus__rip-a, .la-mail-plus .la-mail-plus__rip-b, .la-mail-plus .la-mail-plus__a, .la-mail-plus .la-mail-plus__fx-lid, .la-mail-plus .la-mail-plus__fx-fold { animation: none !important; } }
`

export function MailPlusIcon({ size = 24, animate, className, ...props }: MailPlusIconProps) {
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
      className={`la-mail-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-plus-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-plus__fx-fold" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-plus-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-plus-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-plus__rise">
            <path className="la-mail-plus__fx-halo" fill="#000" stroke="#000" strokeWidth="2.4" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
          </g>
          <path className="la-mail-plus__fx-crown" fill="#000" stroke="none" d="M7 0h10v4H7z" />
        </mask>
        <mask id={`la-mail-plus-rips-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-plus__rip-a" pathLength={1} stroke="#000" d="M12 3.4v6" />
          <path className="la-mail-plus__rip-b" pathLength={1} stroke="#000" d="M9 6.4h6" />
        </mask>
        <clipPath id={`la-mail-plus-lid-${uid}`}>
          <path className="la-mail-plus__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#la-mail-plus-mouth-${uid})`}>
          <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <g mask={`url(#la-mail-plus-halo-${uid})`}>
          <g clipPath={`url(#la-mail-plus-lid-${uid})`}>
            <path className="la-mail-plus__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
          </g>
        </g>
        <g clipPath={`url(#la-mail-plus-pocket-${uid})`}>
          <g className="la-mail-plus__rise">
            <g mask={`url(#la-mail-plus-rips-${uid})`}>
              <path className="la-mail-plus__fx-letter" fill="currentColor" stroke="none" d="M8 1.6h8a1 1 0 0 1 1 1V17H7V2.6a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-mail-plus__a">
        <path d="M19 16v6" />
        <path d="M16 19h6" />
      </g>
    </svg>
  )
}

export default MailPlusIcon
