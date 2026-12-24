import { useId, type SVGProps } from 'react'

export interface PhoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut off: the slash pulls out, the handset heals and goes solid with a call, and somebody shouts down the line, once, twice,
// three times, shaking it, until the slash strikes and the line is dead.
const css = `
.la-phone-off .la-phone-off__handset { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-off .la-phone-off__fx-whole, .la-phone-off .la-phone-off__fx-shout { opacity: 0; }
.la-phone-off .la-phone-off__fx-shout-in { transform-box: view-box; transform-origin: 17.9px 6.2px; }
.la-phone-off:hover .la-phone-off__jolt, .la-phone-off.la-on .la-phone-off__jolt { animation: la-phone-off-jolt 1.1s both; }
.la-phone-off:hover .la-phone-off__handset, .la-phone-off.la-on .la-phone-off__handset { animation: la-phone-off-handset 1.1s both; }
.la-phone-off:hover .la-phone-off__cut, .la-phone-off.la-on .la-phone-off__cut { animation: la-phone-off-cut 1.1s steps(1, end) both; }
.la-phone-off:hover .la-phone-off__fx-whole, .la-phone-off.la-on .la-phone-off__fx-whole { animation: la-phone-off-fx-whole 1.1s steps(1, end) both; }
.la-phone-off:hover .la-phone-off__fx-shout, .la-phone-off.la-on .la-phone-off__fx-shout { animation: la-phone-off-fx-shout 1.1s steps(1, end) both; }
.la-phone-off:hover .la-phone-off__fx-shout-in, .la-phone-off.la-on .la-phone-off__fx-shout-in { animation: la-phone-off-fx-shout-in 1.1s both; }
.la-phone-off:hover .la-phone-off__slash, .la-phone-off.la-on .la-phone-off__slash { animation: la-phone-off-slash 1.1s both; }
@keyframes la-phone-off-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.09% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.91%, 100% { transform: none; }
}
@keyframes la-phone-off-handset {
  0% { transform: none; animation-timing-function: steps(1, end); }
  13.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.91% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.36% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.18% { transform: none; animation-timing-function: steps(1, end); }
  30.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.18% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.64% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.45% { transform: none; animation-timing-function: steps(1, end); }
  48.18% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.45% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.91% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.73%, 100% { transform: none; }
}
@keyframes la-phone-off-cut {
  0% { opacity: 1; }
  10% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-phone-off-fx-whole {
  0% { opacity: 0; }
  10% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-phone-off-fx-shout {
  0% { opacity: 0; }
  13.64% { opacity: 1; }
  63.18%, 100% { opacity: 0; }
}
@keyframes la-phone-off-fx-shout-in {
  0% { transform: scale(.3); animation-timing-function: steps(1, end); }
  13.64% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.91% { transform: rotate(-6deg); animation-timing-function: steps(1, end); }
  30.91% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.18% { transform: rotate(6deg); animation-timing-function: steps(1, end); }
  48.18% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.45%, 100% { transform: rotate(-6deg); }
}
@keyframes la-phone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  10.09% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  63.18% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-off .la-phone-off__jolt, .la-phone-off .la-phone-off__handset, .la-phone-off .la-phone-off__cut, .la-phone-off .la-phone-off__fx-whole, .la-phone-off .la-phone-off__fx-shout, .la-phone-off .la-phone-off__fx-shout-in, .la-phone-off .la-phone-off__slash { animation: none !important; } }
`

export function PhoneOffIcon({ size = 24, animate, className, ...props }: PhoneOffIconProps) {
  const id = `la-phone-off-${useId().replace(/\W/g, '')}`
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
      className={`la-phone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bang`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={2} d="M17.9 3.3v3.2M17.9 9.4v.01" />
        </mask>
      </defs>
      <g className="la-phone-off__jolt">
        <g className="la-phone-off__cut">
          <path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" />
          <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />
        </g>
        <g className="la-phone-off__handset">
          <path className="la-phone-off__fx-whole" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        </g>
        <g className="la-phone-off__fx-shout" fill="currentColor" stroke="none">
          <path className="la-phone-off__fx-shout-in" mask={`url(#${id}-bang)`} d="M17.90 0.30 L19.30 2.35 L21.69 1.68 L21.45 4.15 L23.71 5.18 L21.94 6.91 L23.01 9.15 L20.54 9.34 L19.92 11.74 L17.90 10.30 L15.88 11.74 L15.26 9.34 L12.79 9.15 L13.86 6.91 L12.09 5.18 L14.35 4.15 L14.11 1.68 L16.50 2.35z" />
        </g>
        <path className="la-phone-off__slash" pathLength={1} d="M22 2 2 22" />
      </g>
    </svg>
  )
}

export default PhoneOffIcon
