import { type SVGProps, useId } from 'react'

export interface MailMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clearing the post: the flap swings open and two letters pop up; the minus jabs at the envelope and one letter is
// gone, jabs again and the other is gone too, and the flap is slapped shut on nothing.
const css = `
.la-mail-minus .la-mail-minus__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-minus .la-mail-minus__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-minus .la-mail-minus__tilt-a { transform-box: view-box; transform-origin: 12px 15px; transform: translate(-2.6px, .8px) rotate(-14deg); }
.la-mail-minus .la-mail-minus__tilt-b { transform-box: view-box; transform-origin: 12px 15px; transform: translate(2.6px, .8px) rotate(14deg); }
.la-mail-minus .la-mail-minus__fx-mouth, .la-mail-minus .la-mail-minus__fx-crown-a, .la-mail-minus .la-mail-minus__fx-crown-b, .la-mail-minus .la-mail-minus__fx-a, .la-mail-minus .la-mail-minus__fx-b, .la-mail-minus .la-mail-minus__fx-lower, .la-mail-minus .la-mail-minus__fx-raised { opacity: 0; }
.la-mail-minus:hover .la-mail-minus__envelope, .la-mail-minus.la-on .la-mail-minus__envelope { animation: la-mail-minus-envelope 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-lower, .la-mail-minus.la-on .la-mail-minus__fx-lower { animation: la-mail-minus-show-lower 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-raised, .la-mail-minus.la-on .la-mail-minus__fx-raised { animation: la-mail-minus-show-raised 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-mouth, .la-mail-minus.la-on .la-mail-minus__fx-mouth { animation: la-mail-minus-show-mouth 1.25s both; }
.la-mail-minus:hover .la-mail-minus__a, .la-mail-minus.la-on .la-mail-minus__a { animation: la-mail-minus-a 1.25s both; }
.la-mail-minus:hover .la-mail-minus__b, .la-mail-minus.la-on .la-mail-minus__b { animation: la-mail-minus-b 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-a, .la-mail-minus.la-on .la-mail-minus__fx-a { animation: la-mail-minus-show-a 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-b, .la-mail-minus.la-on .la-mail-minus__fx-b { animation: la-mail-minus-show-b 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-crown-a, .la-mail-minus.la-on .la-mail-minus__fx-crown-a { animation: la-mail-minus-show-crown-a 1.25s both; }
.la-mail-minus:hover .la-mail-minus__fx-crown-b, .la-mail-minus.la-on .la-mail-minus__fx-crown-b { animation: la-mail-minus-show-crown-b 1.25s both; }
.la-mail-minus:hover .la-mail-minus__minus, .la-mail-minus.la-on .la-mail-minus__minus { animation: la-mail-minus-minus 1.25s both; }
@keyframes la-mail-minus-envelope {
  0% { transform: none; animation-timing-function: linear; }
  75.2% { transform: none; animation-timing-function: ease-out; }
  78.4% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  91.2%, 100% { transform: none; }
}
@keyframes la-mail-minus-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  11.2% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  75.2% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  76%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-minus-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  20% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  64.8% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  71.92% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-minus-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.2% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-a {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  15.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { transform: none; animation-timing-function: linear; }
  52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  67.2%, 100% { transform: none; }
}
@keyframes la-mail-minus-b {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  15.2% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { transform: none; animation-timing-function: linear; }
  36.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.8% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  52%, 100% { transform: none; }
}
@keyframes la-mail-minus-show-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-show-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-show-crown-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  56.8%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-show-crown-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  43.2%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-minus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.4% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.8% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-minus .la-mail-minus__envelope, .la-mail-minus .la-mail-minus__fx-lower, .la-mail-minus .la-mail-minus__fx-raised, .la-mail-minus .la-mail-minus__fx-mouth, .la-mail-minus .la-mail-minus__a, .la-mail-minus .la-mail-minus__b, .la-mail-minus .la-mail-minus__fx-a, .la-mail-minus .la-mail-minus__fx-b, .la-mail-minus .la-mail-minus__fx-crown-a, .la-mail-minus .la-mail-minus__fx-crown-b, .la-mail-minus .la-mail-minus__minus { animation: none !important; } }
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
          <path className="la-mail-minus__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-minus-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-minus-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-minus__fx-crown-a" fill="#000" stroke="none" d="M8.5 0h3.7v4H8.5z" />
          <path className="la-mail-minus__fx-crown-b" fill="#000" stroke="none" d="M11.8 0h3.7v4h-3.7z" />
          <g className="la-mail-minus__tilt-a">
            <g className="la-mail-minus__a">
              <path className="la-mail-minus__fx-a" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
          <g className="la-mail-minus__tilt-b">
            <g className="la-mail-minus__b">
              <path className="la-mail-minus__fx-b" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </mask>
        <mask id={`la-mail-minus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-minus__tilt-b">
            <g className="la-mail-minus__b">
              <path className="la-mail-minus__fx-b" fill="#000" stroke="#000" strokeWidth="2.4" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </mask>
        <mask id={`la-mail-minus-words-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.5" d="M10.4 5.2h3.2M10.4 8.2h3.2" />
        </mask>
      </defs>
      <g className="la-mail-minus__envelope">
        <g mask={`url(#la-mail-minus-mouth-${uid})`}>
          <path d="M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-minus__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <g mask={`url(#la-mail-minus-halo-${uid})`}>
          <path className="la-mail-minus__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
        <g clipPath={`url(#la-mail-minus-pocket-${uid})`}>
          <g mask={`url(#la-mail-minus-beside-${uid})`}>
            <g className="la-mail-minus__tilt-a">
              <g className="la-mail-minus__a" mask={`url(#la-mail-minus-words-${uid})`}>
                <path className="la-mail-minus__fx-a" fill="currentColor" stroke="none" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
              </g>
            </g>
          </g>
          <g className="la-mail-minus__tilt-b">
            <g className="la-mail-minus__b" mask={`url(#la-mail-minus-words-${uid})`}>
              <path className="la-mail-minus__fx-b" fill="currentColor" stroke="none" d="M9 2h6a1 1 0 0 1 1 1v14H8V3a1 1 0 0 1 1-1z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-mail-minus__minus" d="M16 19h6" />
    </svg>
  )
}

export default MailMinusIcon
