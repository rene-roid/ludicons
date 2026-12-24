import { type SVGProps, useId } from 'react'

export interface VenetianMaskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carnival: somebody is behind the mask. It turns to black silk with two eyes in it, a big fan of peacock feathers
// opens up over it (out of the frame on purpose), the eyes look left and right to see who is watching, blink, and
// the feathers fold away.
const css = `
.la-venetian-mask { overflow: visible; }
.la-venetian-mask .la-venetian-mask__fx-silk { opacity: 0; }
.la-venetian-mask .la-venetian-mask__fx-fan-a { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-fan-b { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-fan-c { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-fan-d { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-fan-e { transform-box: view-box; transform-origin: 12px 12px; }
.la-venetian-mask .la-venetian-mask__fx-fan { opacity: 0; }
.la-venetian-mask:hover .la-venetian-mask__mask, .la-venetian-mask.la-on .la-venetian-mask__mask { animation: la-venetian-mask-dip 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-silk, .la-venetian-mask.la-on .la-venetian-mask__fx-silk { animation: la-venetian-mask-silk-show 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__slits, .la-venetian-mask.la-on .la-venetian-mask__slits { animation: la-venetian-mask-slits-hide 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan-a, .la-venetian-mask.la-on .la-venetian-mask__fx-fan-a { animation: la-venetian-mask-fan-a 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan-b, .la-venetian-mask.la-on .la-venetian-mask__fx-fan-b { animation: la-venetian-mask-fan-b 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan-c, .la-venetian-mask.la-on .la-venetian-mask__fx-fan-c { animation: la-venetian-mask-fan-c 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan-d, .la-venetian-mask.la-on .la-venetian-mask__fx-fan-d { animation: la-venetian-mask-fan-d 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan-e, .la-venetian-mask.la-on .la-venetian-mask__fx-fan-e { animation: la-venetian-mask-fan-e 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__fx-fan, .la-venetian-mask.la-on .la-venetian-mask__fx-fan { animation: la-venetian-mask-fan-show 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__pupils, .la-venetian-mask.la-on .la-venetian-mask__pupils { animation: la-venetian-mask-look 1.25s both; }
.la-venetian-mask:hover .la-venetian-mask__eyes, .la-venetian-mask.la-on .la-venetian-mask__eyes { animation: la-venetian-mask-blink 1.25s both; }
@keyframes la-venetian-mask-dip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { transform: translate(0px, 3px); animation-timing-function: linear; }
  80% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.8%, 100% { transform: none; }
}
@keyframes la-venetian-mask-silk-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 0; }
}
@keyframes la-venetian-mask-slits-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.4% { opacity: 0; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 1; }
}
@keyframes la-venetian-mask-fan-a {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  13.6% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: rotate(-5.16deg) scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: rotate(-43deg) scale(0.94); animation-timing-function: linear; }
  72% { transform: rotate(-43deg) scale(0.94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8% { transform: rotate(-5.16deg) scale(0.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2%, 100% { transform: scale(0.2); }
}
@keyframes la-venetian-mask-fan-b {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  13.6% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: rotate(-2.64deg) scale(0.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.4% { transform: rotate(-22deg) scale(0.98); animation-timing-function: linear; }
  72% { transform: rotate(-22deg) scale(0.98); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8% { transform: rotate(-2.64deg) scale(0.78); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2%, 100% { transform: scale(0.2); }
}
@keyframes la-venetian-mask-fan-c {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  13.6% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: none; animation-timing-function: linear; }
  72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8% { transform: scale(0.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2%, 100% { transform: scale(0.2); }
}
@keyframes la-venetian-mask-fan-d {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  13.6% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: rotate(2.64deg) scale(0.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.4% { transform: rotate(22deg) scale(0.98); animation-timing-function: linear; }
  72% { transform: rotate(22deg) scale(0.98); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8% { transform: rotate(2.64deg) scale(0.78); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2%, 100% { transform: scale(0.2); }
}
@keyframes la-venetian-mask-fan-e {
  0% { transform: scale(0.2); animation-timing-function: linear; }
  13.6% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { transform: rotate(5.16deg) scale(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: rotate(43deg) scale(0.94); animation-timing-function: linear; }
  72% { transform: rotate(43deg) scale(0.94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8% { transform: rotate(5.16deg) scale(0.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2%, 100% { transform: scale(0.2); }
}
@keyframes la-venetian-mask-fan-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 0; }
}
@keyframes la-venetian-mask-look {
  0% { transform: none; animation-timing-function: linear; }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6% { transform: translate(-1.1px, 0px); animation-timing-function: linear; }
  48% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translate(1.1px, 0px); animation-timing-function: linear; }
  64.8% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6%, 100% { transform: none; }
}
@keyframes la-venetian-mask-blink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  72% { opacity: 0; animation-timing-function: steps(1, end); }
  78.4%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-venetian-mask .la-venetian-mask__mask, .la-venetian-mask .la-venetian-mask__fx-silk, .la-venetian-mask .la-venetian-mask__slits, .la-venetian-mask .la-venetian-mask__fx-fan-a, .la-venetian-mask .la-venetian-mask__fx-fan-b, .la-venetian-mask .la-venetian-mask__fx-fan-c, .la-venetian-mask .la-venetian-mask__fx-fan-d, .la-venetian-mask .la-venetian-mask__fx-fan-e, .la-venetian-mask .la-venetian-mask__fx-fan, .la-venetian-mask .la-venetian-mask__pupils, .la-venetian-mask .la-venetian-mask__eyes { animation: none !important; } }
`

export function VenetianMaskIcon({ size = 24, animate, className, ...props }: VenetianMaskIconProps) {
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
      className={`la-venetian-mask${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-venetian-mask-silk-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <g className="la-venetian-mask__eyes">
            <path fill="#000" stroke="#000" strokeWidth={.8} d="M5 10.7q3.6-.6 5.2 3-3.6.8-5.2-3zM19 10.7q-3.6-.6-5.2 3 3.6.8 5.2-3z" />
            <path className="la-venetian-mask__pupils" stroke="#fff" strokeWidth={2.1} d="M7.6 12.2h.01M16.4 12.2h.01" />
          </g>
        </mask>
        <mask id={`la-venetian-mask-back-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path fill="#000" stroke="#000" strokeWidth={4.2} d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
        </mask>
        <mask id={`la-venetian-mask-eyelets-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="12" cy="-1.6" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-venetian-mask__mask">
        <g className="la-venetian-mask__fx-fan" mask={`url(#la-venetian-mask-back-${uid})`}>
          <path className="la-venetian-mask__fx-fan-a" mask={`url(#la-venetian-mask-eyelets-${uid})`} fill="currentColor" stroke="none" d="M12 12C11.4 7 9.6 2.6 9.6-.9 9.6-3 10.7-4.8 12-6 13.3-4.8 14.4-3 14.4-.9 14.4 2.6 12.6 7 12 12z" />
          <path className="la-venetian-mask__fx-fan-b" mask={`url(#la-venetian-mask-eyelets-${uid})`} fill="currentColor" stroke="none" d="M12 12C11.4 7 9.6 2.6 9.6-.9 9.6-3 10.7-4.8 12-6 13.3-4.8 14.4-3 14.4-.9 14.4 2.6 12.6 7 12 12z" />
          <path className="la-venetian-mask__fx-fan-c" mask={`url(#la-venetian-mask-eyelets-${uid})`} fill="currentColor" stroke="none" d="M12 12C11.4 7 9.6 2.6 9.6-.9 9.6-3 10.7-4.8 12-6 13.3-4.8 14.4-3 14.4-.9 14.4 2.6 12.6 7 12 12z" />
          <path className="la-venetian-mask__fx-fan-d" mask={`url(#la-venetian-mask-eyelets-${uid})`} fill="currentColor" stroke="none" d="M12 12C11.4 7 9.6 2.6 9.6-.9 9.6-3 10.7-4.8 12-6 13.3-4.8 14.4-3 14.4-.9 14.4 2.6 12.6 7 12 12z" />
          <path className="la-venetian-mask__fx-fan-e" mask={`url(#la-venetian-mask-eyelets-${uid})`} fill="currentColor" stroke="none" d="M12 12C11.4 7 9.6 2.6 9.6-.9 9.6-3 10.7-4.8 12-6 13.3-4.8 14.4-3 14.4-.9 14.4 2.6 12.6 7 12 12z" />
        </g>
        <path d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
        <path className="la-venetian-mask__fx-silk" mask={`url(#la-venetian-mask-silk-${uid})`} fill="currentColor" d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" />
        <g className="la-venetian-mask__slits">
          <path d="M18 11c-1.5 0-2.5.5-3 2" />
          <path d="M6 11c1.5 0 2.5.5 3 2" />
        </g>
      </g>
    </svg>
  )
}

export default VenetianMaskIcon
