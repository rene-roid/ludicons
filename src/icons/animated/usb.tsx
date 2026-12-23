import type { SVGProps } from 'react'

export interface UsbIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Each to its own port: the hub swells and sends out a ball, a block and an arrowhead; each runs up its own branch and
// lights up the end that has its shape.
const css = `
.la-usb .la-usb__fx-hub, .la-usb .la-usb__fx-ball, .la-usb .la-usb__fx-block, .la-usb .la-usb__fx-head, .la-usb .la-usb__fx-end-ball, .la-usb .la-usb__fx-end-block, .la-usb .la-usb__fx-end-head { opacity: 0; }
.la-usb .la-usb__fx-hub { transform-box: view-box; transform-origin: 4px 20px; }
.la-usb .la-usb__fx-end-ball { transform-box: view-box; transform-origin: 10px 7px; }
.la-usb .la-usb__fx-end-block { transform-box: view-box; transform-origin: 19px 12px; }
.la-usb .la-usb__fx-end-head { transform-box: view-box; transform-origin: 20px 4px; }
.la-usb:hover .la-usb__fx-hub, .la-usb.la-on .la-usb__fx-hub { animation: la-usb-hub 1.3s both; }
.la-usb:hover .la-usb__fx-ball, .la-usb.la-on .la-usb__fx-ball { animation: la-usb-ball 1.3s both; }
.la-usb:hover .la-usb__fx-block, .la-usb.la-on .la-usb__fx-block { animation: la-usb-block 1.3s both; }
.la-usb:hover .la-usb__fx-head, .la-usb.la-on .la-usb__fx-head { animation: la-usb-head 1.3s both; }
.la-usb:hover .la-usb__fx-end-ball, .la-usb.la-on .la-usb__fx-end-ball { animation: la-usb-end-ball 1.3s both; }
.la-usb:hover .la-usb__fx-end-block, .la-usb.la-on .la-usb__fx-end-block { animation: la-usb-end-block 1.3s both; }
.la-usb:hover .la-usb__fx-end-head, .la-usb.la-on .la-usb__fx-end-head { animation: la-usb-end-head 1.3s both; }
@keyframes la-usb-hub {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  .1% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9%, 45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  56.1%, 100% { opacity: 0; transform: scale(.6); }
}
@keyframes la-usb-ball {
  0% { opacity: 0; transform: translate(4px, 20px); animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: linear; }
  13.57% { opacity: 1; transform: translate(7px, 17px); animation-timing-function: linear; }
  19.38% { opacity: 1; transform: translate(5px, 12px); animation-timing-function: linear; }
  27.00% { opacity: 1; transform: translate(10px, 7px); animation-timing-function: steps(1, end); }
  27.1%, 100% { opacity: 0; transform: translate(10px, 7px); }
}
@keyframes la-usb-block {
  0% { opacity: 0; transform: translate(4px, 20px); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: linear; }
  33.69% { opacity: 1; transform: translate(10px, 14px); animation-timing-function: linear; }
  39.21% { opacity: 1; transform: translate(15px, 16px); animation-timing-function: linear; }
  45.00% { opacity: 1; transform: translate(19px, 12px); animation-timing-function: steps(1, end); }
  45.1%, 100% { opacity: 0; transform: translate(19px, 12px); }
}
@keyframes la-usb-head {
  0% { opacity: 0; transform: translate(4px, 20px); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: linear; }
  61.00% { opacity: 1; transform: translate(19.4px, 4.6px); animation-timing-function: steps(1, end); }
  61.1%, 100% { opacity: 0; transform: translate(19.4px, 4.6px); }
}
@keyframes la-usb-end-ball {
  0% { opacity: 0; transform: scale(.65); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: scale(.55); }
}
@keyframes la-usb-end-block {
  0% { opacity: 0; transform: scale(.65); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: scale(.55); }
}
@keyframes la-usb-end-head {
  0% { opacity: 0; transform: scale(.65); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: scale(.55); }
}
@media (prefers-reduced-motion: reduce) { .la-usb .la-usb__fx-hub, .la-usb .la-usb__fx-ball, .la-usb .la-usb__fx-block, .la-usb .la-usb__fx-head, .la-usb .la-usb__fx-end-ball, .la-usb .la-usb__fx-end-block, .la-usb .la-usb__fx-end-head { animation: none !important; } }
`

export function UsbIcon({ size = 24, animate, className, ...props }: UsbIconProps) {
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
      className={`la-usb${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="10" cy="7" r="1" />
      <circle cx="4" cy="20" r="1" />
      <path d="M4.7 19.3 19 5" />
      <path d="m21 3-3 1 2 2Z" />
      <path d="M9.26 7.68 5 12l2 5" />
      <path d="m10 14 5 2 3.5-3.5" />
      <path d="m18 12 1-1 1 1-1 1Z" />
      {/* the three packets and the ends they light up */}
      <g fill="currentColor" stroke="none">
        <circle className="la-usb__fx-hub" cx="4" cy="20" r="3.4" />
        <circle className="la-usb__fx-ball" r="2.5" />
        <path className="la-usb__fx-block" d="M0-3.3 3.3 0 0 3.3-3.3 0z" />
        <path className="la-usb__fx-head" d="M2.4-2.4-3.4-.8.8 3.4z" />
        <circle className="la-usb__fx-end-ball" cx="10" cy="7" r="3.5" />
        <path className="la-usb__fx-end-block" d="M19 7.6 23.4 12 19 16.4 14.6 12z" />
        <path className="la-usb__fx-end-head" d="M22.8 1.2 14.6 3.6l5.8 5.8z" />
      </g>
    </svg>
  )
}

export default UsbIcon
