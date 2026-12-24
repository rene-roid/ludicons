import { type SVGProps } from 'react'

export interface PartyPopperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired: everything that has flown out is sucked back into the cone, which squats down on its point and
// trembles with it, then BANG, it kicks back, the streamers whip out and the confetti shoots past them, tumbles down
// and is gone.
const css = `
.la-party-popper { overflow: visible; }
.la-party-popper .la-party-popper__fx-bit-a, .la-party-popper .la-party-popper__fx-bit-b, .la-party-popper .la-party-popper__fx-bit-c, .la-party-popper .la-party-popper__fx-bit-d, .la-party-popper .la-party-popper__fx-bit-e { opacity: 0; }
.la-party-popper .la-party-popper__cone { transform-box: view-box; transform-origin: 2px 22px; }
.la-party-popper .la-party-popper__fx-bit-a { transform-box: view-box; transform-origin: 0 0; }
.la-party-popper .la-party-popper__fx-bit-b { transform-box: view-box; transform-origin: 0 0; }
.la-party-popper .la-party-popper__fx-bit-c { transform-box: view-box; transform-origin: 0 0; }
.la-party-popper .la-party-popper__fx-bit-d { transform-box: view-box; transform-origin: 0 0; }
.la-party-popper .la-party-popper__fx-bit-e { transform-box: view-box; transform-origin: 0 0; }
.la-party-popper:hover .la-party-popper__cone, .la-party-popper.la-on .la-party-popper__cone { animation: la-party-popper-cone 1.15s both; }
.la-party-popper:hover .la-party-popper__dot-a, .la-party-popper.la-on .la-party-popper__dot-a { animation: la-party-popper-dot-a 1.15s both; }
.la-party-popper:hover .la-party-popper__dot-b, .la-party-popper.la-on .la-party-popper__dot-b { animation: la-party-popper-dot-b 1.15s both; }
.la-party-popper:hover .la-party-popper__dot-c, .la-party-popper.la-on .la-party-popper__dot-c { animation: la-party-popper-dot-c 1.15s both; }
.la-party-popper:hover .la-party-popper__dot-d, .la-party-popper.la-on .la-party-popper__dot-d { animation: la-party-popper-dot-d 1.15s both; }
.la-party-popper:hover .la-party-popper__curl-a, .la-party-popper.la-on .la-party-popper__curl-a { animation: la-party-popper-curl-a 1.15s both; }
.la-party-popper:hover .la-party-popper__curl-b, .la-party-popper.la-on .la-party-popper__curl-b { animation: la-party-popper-curl-b 1.15s both; }
.la-party-popper:hover .la-party-popper__curl-c, .la-party-popper.la-on .la-party-popper__curl-c { animation: la-party-popper-curl-c 1.15s both; }
.la-party-popper:hover .la-party-popper__fx-bit-a, .la-party-popper.la-on .la-party-popper__fx-bit-a { animation: la-party-popper-prop-bit-a 1.15s both; }
.la-party-popper:hover .la-party-popper__fx-bit-b, .la-party-popper.la-on .la-party-popper__fx-bit-b { animation: la-party-popper-prop-bit-b 1.15s both; }
.la-party-popper:hover .la-party-popper__fx-bit-c, .la-party-popper.la-on .la-party-popper__fx-bit-c { animation: la-party-popper-prop-bit-c 1.15s both; }
.la-party-popper:hover .la-party-popper__fx-bit-d, .la-party-popper.la-on .la-party-popper__fx-bit-d { animation: la-party-popper-prop-bit-d 1.15s both; }
.la-party-popper:hover .la-party-popper__fx-bit-e, .la-party-popper.la-on .la-party-popper__fx-bit-e { animation: la-party-popper-prop-bit-e 1.15s both; }
@keyframes la-party-popper-cone {
  0% { transform: none; animation-timing-function: linear; }
  14.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: rotate(-45deg) scale(.86, 1.05) rotate(45deg); animation-timing-function: linear; }
  25.65% { transform: rotate(-43deg) scale(.85, 1.05) rotate(45deg); animation-timing-function: linear; }
  28.7% { transform: rotate(-47deg) scale(.84, 1.05) rotate(45deg); animation-timing-function: linear; }
  31.74% { transform: rotate(-43deg) scale(.83, 1.05) rotate(45deg); animation-timing-function: linear; }
  34.78% { transform: rotate(-46deg) scale(.82, 1.05) rotate(45deg); animation-timing-function: linear; }
  37.39% { transform: rotate(-45deg) scale(1.1, .97) rotate(45deg); animation-timing-function: linear; }
  41.74% { transform: rotate(-45deg) scale(1.1, .97) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39%, 100% { transform: none; }
}
@keyframes la-party-popper-dot-a {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { opacity: 1; transform: translate(-3.8px, 10.8px); animation-timing-function: steps(1, end); }
  16.61% { opacity: 0; transform: translate(-3.8px, 10.8px); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(-3.8px, 10.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.78%, 100% { opacity: 1; transform: none; }
}
@keyframes la-party-popper-dot-b {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { opacity: 1; transform: translate(-9.8px, -3.2px); animation-timing-function: steps(1, end); }
  16.61% { opacity: 0; transform: translate(-9.8px, -3.2px); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(-9.8px, -3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.52%, 100% { opacity: 1; transform: none; }
}
@keyframes la-party-popper-dot-c {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { opacity: 1; transform: translate(-10.8px, 5.8px); animation-timing-function: steps(1, end); }
  16.61% { opacity: 0; transform: translate(-10.8px, 5.8px); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(-10.8px, 5.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39%, 100% { opacity: 1; transform: none; }
}
@keyframes la-party-popper-dot-d {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { opacity: 1; transform: translate(5.2px, 9.8px); animation-timing-function: steps(1, end); }
  16.61% { opacity: 0; transform: translate(5.2px, 9.8px); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(5.2px, 9.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.65%, 100% { opacity: 1; transform: none; }
}
@keyframes la-party-popper-curl-a {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  13.13% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.78%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-party-popper-curl-b {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  13.13% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-party-popper-curl-c {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  13.13% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.96; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.52%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-party-popper-prop-bit-a {
  0% { opacity: 0; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: translate(12.6px, -2.5px) rotate(120deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.61% { opacity: 1; transform: translate(13.6px, 4.5px) rotate(240deg) scale(.3); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translate(12.6px, -2.5px); }
}
@keyframes la-party-popper-prop-bit-b {
  0% { opacity: 0; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: translate(19.5px, -1.5px) rotate(-140deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.61% { opacity: 1; transform: translate(20.5px, 7.5px) rotate(-280deg) scale(.3); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translate(19.5px, -1.5px); }
}
@keyframes la-party-popper-prop-bit-c {
  0% { opacity: 0; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: translate(26px, 4px) rotate(160deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.61% { opacity: 1; transform: translate(27px, 13px) rotate(320deg) scale(.3); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translate(26px, 4px); }
}
@keyframes la-party-popper-prop-bit-d {
  0% { opacity: 0; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: translate(26.5px, 12.5px) rotate(-120deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.61% { opacity: 1; transform: translate(27.5px, 20.5px) rotate(-240deg) scale(.3); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translate(26.5px, 12.5px); }
}
@keyframes la-party-popper-prop-bit-e {
  0% { opacity: 0; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: translate(11.2px, 12.8px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: translate(17.6px, 12.2px) rotate(100deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.61% { opacity: 1; transform: translate(18.6px, 17.2px) rotate(200deg) scale(.3); animation-timing-function: steps(1, end); }
  82.7%, 100% { opacity: 0; transform: translate(17.6px, 12.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-party-popper .la-party-popper__cone, .la-party-popper .la-party-popper__dot-a, .la-party-popper .la-party-popper__dot-b, .la-party-popper .la-party-popper__dot-c, .la-party-popper .la-party-popper__dot-d, .la-party-popper .la-party-popper__curl-a, .la-party-popper .la-party-popper__curl-b, .la-party-popper .la-party-popper__curl-c, .la-party-popper .la-party-popper__fx-bit-a, .la-party-popper .la-party-popper__fx-bit-b, .la-party-popper .la-party-popper__fx-bit-c, .la-party-popper .la-party-popper__fx-bit-d, .la-party-popper .la-party-popper__fx-bit-e { animation: none !important; } }
`

export function PartyPopperIcon({ size = 24, animate, className, ...props }: PartyPopperIconProps) {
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
      className={`la-party-popper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-party-popper__fx-bit-a" fill="currentColor" stroke="none" d="M-1.5-1.5h3v3h-3z" />
      <path className="la-party-popper__fx-bit-b" fill="currentColor" stroke="none" d="M0-2 2 1.5h-4z" />
      <path className="la-party-popper__fx-bit-c" fill="currentColor" stroke="none" d="M-1.5-1.5h3v3h-3z" />
      <path className="la-party-popper__fx-bit-d" fill="currentColor" stroke="none" d="M0-2 2 1.5h-4z" />
      <path className="la-party-popper__fx-bit-e" fill="currentColor" stroke="none" d="M-1.4-1.4h2.8v2.8h-2.8z" />
      <path className="la-party-popper__curl-a" pathLength={1} d="M10 2.015a3 3 0 0 1 .836 3.216" />
      <path className="la-party-popper__curl-b" pathLength={1} d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2" />
      <path className="la-party-popper__dot-a" d="M15 2h.01" />
      <path className="la-party-popper__dot-b" d="M21 16h.01" />
      <path className="la-party-popper__curl-c" pathLength={1} d="M22 11.764a3 3 0 0 0-4.246.247" />
      <path className="la-party-popper__dot-c" d="M22 7h.01" />
      <path className="la-party-popper__dot-d" d="M6 3h.01" />
      <g className="la-party-popper__cone">
        <path d="M3.828 15.828 8.13 20.13" />
        <path d="m5.46 11.462 7.001 7" />
        <path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z" />
      </g>
    </svg>
  )
}

export default PartyPopperIcon
