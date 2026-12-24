import type { SVGProps } from 'react'

export interface PhoneOutgoingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Placing a call: a keypad comes up, four keys are pressed one after another, and the call goes out: the handset goes
// solid and kicks back as the arrow shoots off to the corner.
const css = `
.la-phone-outgoing .la-phone-outgoing__arrow { transform-box: view-box; transform-origin: 16px 8px; }
.la-phone-outgoing .la-phone-outgoing__fx-live, .la-phone-outgoing .la-phone-outgoing__fx-pad { opacity: 0; }
.la-phone-outgoing .la-phone-outgoing__fx-pad-in { transform-box: view-box; transform-origin: 17.3px 6.6px; }
.la-phone-outgoing .la-phone-outgoing__key-a, .la-phone-outgoing .la-phone-outgoing__key-f, .la-phone-outgoing .la-phone-outgoing__key-h, .la-phone-outgoing .la-phone-outgoing__key-c { transform-box: fill-box; transform-origin: center; }
.la-phone-outgoing:hover .la-phone-outgoing__arrow-in, .la-phone-outgoing.la-on .la-phone-outgoing__arrow-in { animation: la-phone-outgoing-arrow-in 1.15s steps(1, end) both; }
.la-phone-outgoing:hover .la-phone-outgoing__arrow, .la-phone-outgoing.la-on .la-phone-outgoing__arrow { animation: la-phone-outgoing-arrow 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__handset, .la-phone-outgoing.la-on .la-phone-outgoing__handset { animation: la-phone-outgoing-handset 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__fx-pad, .la-phone-outgoing.la-on .la-phone-outgoing__fx-pad { animation: la-phone-outgoing-fx-pad 1.15s steps(1, end) both; }
.la-phone-outgoing:hover .la-phone-outgoing__fx-pad-in, .la-phone-outgoing.la-on .la-phone-outgoing__fx-pad-in { animation: la-phone-outgoing-fx-pad-in 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__fx-live, .la-phone-outgoing.la-on .la-phone-outgoing__fx-live { animation: la-phone-outgoing-fx-live 1.15s steps(1, end) both; }
.la-phone-outgoing:hover .la-phone-outgoing__key-a, .la-phone-outgoing.la-on .la-phone-outgoing__key-a { animation: la-phone-outgoing-key-a 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__key-f, .la-phone-outgoing.la-on .la-phone-outgoing__key-f { animation: la-phone-outgoing-key-f 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__key-h, .la-phone-outgoing.la-on .la-phone-outgoing__key-h { animation: la-phone-outgoing-key-h 1.15s both; }
.la-phone-outgoing:hover .la-phone-outgoing__key-c, .la-phone-outgoing.la-on .la-phone-outgoing__key-c { animation: la-phone-outgoing-key-c 1.15s both; }
@keyframes la-phone-outgoing-arrow-in {
  0% { opacity: 1; }
  9.57% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@keyframes la-phone-outgoing-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.57% { transform: translate(-4px, 4px) scale(.4); animation-timing-function: steps(1, end); }
  60% { transform: translate(-4.4px, 4.4px) scale(.5); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  73.04%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-handset {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.22% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.74%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-fx-pad {
  0% { opacity: 0; }
  10.43% { opacity: 1; }
  57.39%, 100% { opacity: 0; }
}
@keyframes la-phone-outgoing-fx-pad-in {
  0% { transform: scale(0.4); animation-timing-function: steps(1, end); }
  10.43% { transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.52% { transform: none; animation-timing-function: steps(1, end); }
  52.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.39%, 100% { transform: scale(0.4); }
}
@keyframes la-phone-outgoing-fx-live {
  0% { opacity: 0; }
  57.39% { opacity: 1; }
  86.96%, 100% { opacity: 0; }
}
@keyframes la-phone-outgoing-key-a {
  0% { transform: none; animation-timing-function: steps(1, end); }
  16.52% { transform: scale(1.75); animation-timing-function: steps(1, end); }
  23.48% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.09%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-key-f {
  0% { transform: none; animation-timing-function: steps(1, end); }
  26.09% { transform: scale(1.75); animation-timing-function: steps(1, end); }
  33.04% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.65%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-key-h {
  0% { transform: none; animation-timing-function: steps(1, end); }
  35.65% { transform: scale(1.75); animation-timing-function: steps(1, end); }
  42.61% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-key-c {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.22% { transform: scale(1.75); animation-timing-function: steps(1, end); }
  52.17% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-outgoing .la-phone-outgoing__arrow-in, .la-phone-outgoing .la-phone-outgoing__arrow, .la-phone-outgoing .la-phone-outgoing__handset, .la-phone-outgoing .la-phone-outgoing__fx-pad, .la-phone-outgoing .la-phone-outgoing__fx-pad-in, .la-phone-outgoing .la-phone-outgoing__fx-live, .la-phone-outgoing .la-phone-outgoing__key-a, .la-phone-outgoing .la-phone-outgoing__key-f, .la-phone-outgoing .la-phone-outgoing__key-h, .la-phone-outgoing .la-phone-outgoing__key-c { animation: none !important; } }
`

export function PhoneOutgoingIcon({ size = 24, animate, className, ...props }: PhoneOutgoingIconProps) {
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
      className={`la-phone-outgoing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-phone-outgoing__arrow-in">
        <g className="la-phone-outgoing__arrow">
          <path d="m16 8 6-6" />
          <path d="M22 8V2h-6" />
        </g>
      </g>
      <g className="la-phone-outgoing__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        <path className="la-phone-outgoing__fx-live" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-outgoing__fx-pad" fill="currentColor" stroke="none">
        <g className="la-phone-outgoing__fx-pad-in">
          <g className="la-phone-outgoing__key-a"><circle className="la-phone-outgoing__fx-pad-in-art" cx="13" cy="2.4" r="1.2" /></g>
          <circle className="la-phone-outgoing__fx-pad-in-art" cx="17.3" cy="2.4" r="1.2" />
          <g className="la-phone-outgoing__key-c"><circle className="la-phone-outgoing__fx-pad-in-art" cx="21.6" cy="2.4" r="1.2" /></g>
          <circle className="la-phone-outgoing__fx-pad-in-art" cx="13" cy="6.6" r="1.2" />
          <circle className="la-phone-outgoing__fx-pad-in-art" cx="17.3" cy="6.6" r="1.2" />
          <g className="la-phone-outgoing__key-f"><circle className="la-phone-outgoing__fx-pad-in-art" cx="21.6" cy="6.6" r="1.2" /></g>
          <circle className="la-phone-outgoing__fx-pad-in-art" cx="13" cy="10.8" r="1.2" />
          <g className="la-phone-outgoing__key-h"><circle className="la-phone-outgoing__fx-pad-in-art" cx="17.3" cy="10.8" r="1.2" /></g>
          <circle className="la-phone-outgoing__fx-pad-in-art" cx="21.6" cy="10.8" r="1.2" />
        </g>
      </g>
    </svg>
  )
}

export default PhoneOutgoingIcon
