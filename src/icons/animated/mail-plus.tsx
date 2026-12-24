import { type SVGProps, useId } from 'react'

export interface MailPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more letter, and one more: the flap swings open, and each time the plus is pressed another letter pops up
// out of the envelope; then the pair is packed in and the flap is slapped shut.
const css = `
.la-mail-plus .la-mail-plus__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-plus .la-mail-plus__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-plus .la-mail-plus__tilt-a { transform-box: view-box; transform-origin: 12px 15px; transform: translate(-2.6px, .8px) rotate(-14deg); }
.la-mail-plus .la-mail-plus__tilt-b { transform-box: view-box; transform-origin: 12px 15px; transform: translate(2.6px, .8px) rotate(14deg); }
.la-mail-plus .la-mail-plus__plus { transform-box: view-box; transform-origin: 19px 19px; }
.la-mail-plus .la-mail-plus__fx-mouth, .la-mail-plus .la-mail-plus__fx-crown-a, .la-mail-plus .la-mail-plus__fx-crown-b, .la-mail-plus .la-mail-plus__fx-a, .la-mail-plus .la-mail-plus__fx-b, .la-mail-plus .la-mail-plus__fx-lower, .la-mail-plus .la-mail-plus__fx-raised { opacity: 0; }
.la-mail-plus:hover .la-mail-plus__envelope, .la-mail-plus.la-on .la-mail-plus__envelope { animation: la-mail-plus-envelope 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-lower, .la-mail-plus.la-on .la-mail-plus__fx-lower { animation: la-mail-plus-show-lower 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-raised, .la-mail-plus.la-on .la-mail-plus__fx-raised { animation: la-mail-plus-show-raised 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-mouth, .la-mail-plus.la-on .la-mail-plus__fx-mouth { animation: la-mail-plus-show-mouth 1.25s both; }
.la-mail-plus:hover .la-mail-plus__a, .la-mail-plus.la-on .la-mail-plus__a { animation: la-mail-plus-a 1.25s both; }
.la-mail-plus:hover .la-mail-plus__b, .la-mail-plus.la-on .la-mail-plus__b { animation: la-mail-plus-b 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-a, .la-mail-plus.la-on .la-mail-plus__fx-a { animation: la-mail-plus-show-a 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-b, .la-mail-plus.la-on .la-mail-plus__fx-b { animation: la-mail-plus-show-b 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-crown-a, .la-mail-plus.la-on .la-mail-plus__fx-crown-a { animation: la-mail-plus-show-crown-a 1.25s both; }
.la-mail-plus:hover .la-mail-plus__fx-crown-b, .la-mail-plus.la-on .la-mail-plus__fx-crown-b { animation: la-mail-plus-show-crown-b 1.25s both; }
.la-mail-plus:hover .la-mail-plus__plus, .la-mail-plus.la-on .la-mail-plus__plus { animation: la-mail-plus-plus 1.25s both; }
@keyframes la-mail-plus-envelope {
  0% { transform: none; animation-timing-function: linear; }
  75.2% { transform: none; animation-timing-function: ease-out; }
  78.4% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  91.2%, 100% { transform: none; }
}
@keyframes la-mail-plus-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  11.2% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  75.2% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-plus-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  20% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  64.8% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  71.92% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-plus-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-a {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  22.4% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: none; animation-timing-function: linear; }
  59.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.2% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  74.4%, 100% { transform: none; }
}
@keyframes la-mail-plus-b {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  38.4% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: none; animation-timing-function: linear; }
  59.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.2% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  74.4%, 100% { transform: none; }
}
@keyframes la-mail-plus-show-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.4% { opacity: 1; animation-timing-function: steps(1, end); }
  71.2%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-show-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.4% { opacity: 1; animation-timing-function: steps(1, end); }
  71.2%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-show-crown-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-show-crown-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.8% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.4% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.8% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.4% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-plus .la-mail-plus__envelope, .la-mail-plus .la-mail-plus__fx-lower, .la-mail-plus .la-mail-plus__fx-raised, .la-mail-plus .la-mail-plus__fx-mouth, .la-mail-plus .la-mail-plus__a, .la-mail-plus .la-mail-plus__b, .la-mail-plus .la-mail-plus__fx-a, .la-mail-plus .la-mail-plus__fx-b, .la-mail-plus .la-mail-plus__fx-crown-a, .la-mail-plus .la-mail-plus__fx-crown-b, .la-mail-plus .la-mail-plus__plus { animation: none !important; } }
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
          <path className="la-mail-plus__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-plus-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-plus-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-plus__fx-crown-a" fill="#000" stroke="none" d="M8.5 0h3.7v4H8.5z" />
          <path className="la-mail-plus__fx-crown-b" fill="#000" stroke="none" d="M11.8 0h3.7v4h-3.7z" />
          <g className="la-mail-plus__tilt-a">
            <g className="la-mail-plus__a">
              <path className="la-mail-plus__fx-a" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
          <g className="la-mail-plus__tilt-b">
            <g className="la-mail-plus__b">
              <path className="la-mail-plus__fx-b" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </mask>
        <mask id={`la-mail-plus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-plus__tilt-b">
            <g className="la-mail-plus__b">
              <path className="la-mail-plus__fx-b" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </mask>
        <mask id={`la-mail-plus-words-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.5" d="M10.4 5.2h3.2M10.4 8.2h3.2" />
        </mask>
      </defs>
      <g className="la-mail-plus__envelope">
        <g mask={`url(#la-mail-plus-mouth-${uid})`}>
          <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-plus__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <g mask={`url(#la-mail-plus-halo-${uid})`}>
          <path className="la-mail-plus__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
        <g clipPath={`url(#la-mail-plus-pocket-${uid})`}>
          <g mask={`url(#la-mail-plus-beside-${uid})`}>
            <g className="la-mail-plus__tilt-a">
              <g className="la-mail-plus__a" mask={`url(#la-mail-plus-words-${uid})`}>
                <path className="la-mail-plus__fx-a" fill="currentColor" stroke="none" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
              </g>
            </g>
          </g>
          <g className="la-mail-plus__tilt-b">
            <g className="la-mail-plus__b" mask={`url(#la-mail-plus-words-${uid})`}>
              <path className="la-mail-plus__fx-b" fill="currentColor" stroke="none" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-mail-plus__plus">
        <path d="M19 16v6" />
        <path d="M16 19h6" />
      </g>
    </svg>
  )
}

export default MailPlusIcon
