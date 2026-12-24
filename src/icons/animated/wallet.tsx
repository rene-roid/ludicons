import { useId, type SVGProps } from 'react'

export interface WalletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payday: one banknote after another is dropped into the wallet, each landing with a thump, until the notes stick out of
// the top; then the wallet hops up, swallows the lot and is shut.
const css = `
.la-wallet { overflow: visible; }
.la-wallet .la-wallet__fx-in0, .la-wallet .la-wallet__fx-in1, .la-wallet .la-wallet__fx-in2 { opacity: 0; }
.la-wallet .la-wallet__fx-in0-note0, .la-wallet .la-wallet__fx-in1-note1, .la-wallet .la-wallet__fx-in2-note2 { transform-box: view-box; transform-origin: 11.5px 4px; }
.la-wallet:hover .la-wallet__wallet, .la-wallet.la-on .la-wallet__wallet { animation: la-wallet-wallet 1.25s both; }
.la-wallet:hover .la-wallet__fx-in0, .la-wallet.la-on .la-wallet__fx-in0 { animation: la-wallet-fx-in0 1.25s steps(1, end) both; }
.la-wallet:hover .la-wallet__fx-in1, .la-wallet.la-on .la-wallet__fx-in1 { animation: la-wallet-fx-in1 1.25s steps(1, end) both; }
.la-wallet:hover .la-wallet__fx-in2, .la-wallet.la-on .la-wallet__fx-in2 { animation: la-wallet-fx-in2 1.25s steps(1, end) both; }
.la-wallet:hover .la-wallet__fx-in0-note0, .la-wallet.la-on .la-wallet__fx-in0-note0 { animation: la-wallet-fx-in0-note0 1.25s both; }
.la-wallet:hover .la-wallet__fx-in1-note1, .la-wallet.la-on .la-wallet__fx-in1-note1 { animation: la-wallet-fx-in1-note1 1.25s both; }
.la-wallet:hover .la-wallet__fx-in2-note2, .la-wallet.la-on .la-wallet__fx-in2-note2 { animation: la-wallet-fx-in2-note2 1.25s both; }
@keyframes la-wallet-wallet {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2% { transform: none; animation-timing-function: steps(1, end); }
  30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: none; animation-timing-function: steps(1, end); }
  45.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.6% { transform: none; animation-timing-function: steps(1, end); }
  65.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-wallet-fx-in0 {
  0% { opacity: 0; }
  7.2% { opacity: 1; }
  78.4%, 100% { opacity: 0; }
}
@keyframes la-wallet-fx-in1 {
  0% { opacity: 0; }
  22.4% { opacity: 1; }
  78.4%, 100% { opacity: 0; }
}
@keyframes la-wallet-fx-in2 {
  0% { opacity: 0; }
  37.6% { opacity: 1; }
  78.4%, 100% { opacity: 0; }
}
@keyframes la-wallet-fx-in0-note0 {
  0% { transform: translate(-0.5599999999999999px, -17px) rotate(-31.2deg); animation-timing-function: steps(1, end); }
  7.2% { transform: translate(-0.5599999999999999px, -17px) rotate(-31.2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { transform: translate(-1.4px, -3.4px) rotate(-13deg); animation-timing-function: steps(1, end); }
  72% { transform: translate(-1.4px, -3.4px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4%, 100% { transform: translateY(9px); }
}
@keyframes la-wallet-fx-in1-note1 {
  0% { transform: translate(0.8800000000000001px, -17px) rotate(28.8deg); animation-timing-function: steps(1, end); }
  22.4% { transform: translate(0.8800000000000001px, -17px) rotate(28.8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.2% { transform: translate(2.2px, -2.2px) rotate(12deg); animation-timing-function: steps(1, end); }
  72% { transform: translate(2.2px, -2.2px) rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4%, 100% { transform: translateY(9px); }
}
@keyframes la-wallet-fx-in2-note2 {
  0% { transform: translate(0.08000000000000002px, -17px) rotate(-4.8deg); animation-timing-function: steps(1, end); }
  37.6% { transform: translate(0.08000000000000002px, -17px) rotate(-4.8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: translate(0.2px, 0.6px) rotate(-2deg); animation-timing-function: steps(1, end); }
  72% { transform: translate(0.2px, 0.6px) rotate(-2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4%, 100% { transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-wallet .la-wallet__wallet, .la-wallet .la-wallet__fx-in0, .la-wallet .la-wallet__fx-in1, .la-wallet .la-wallet__fx-in2, .la-wallet .la-wallet__fx-in0-note0, .la-wallet .la-wallet__fx-in1-note1, .la-wallet .la-wallet__fx-in2-note2 { animation: none !important; } }
`

export function WalletIcon({ size = 24, animate, className, ...props }: WalletIconProps) {
  const id = `la-wallet-${useId().replace(/\W/g, '')}`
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
      className={`la-wallet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-over`}><path d="M-10-30h44V.9h-44z" /></clipPath>
        <mask id={`${id}-coin`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="11.5" cy="-.6" r="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-n1`} maskUnits="userSpaceOnUse" x="-12" y="-40" width="48" height="80">
          <path fill="#fff" stroke="none" d="M-12-40h48v80h-48z" />
          <g className="la-wallet__fx-in1"><g className="la-wallet__fx-in1-note1"><path fill="#000" stroke="#000" strokeWidth={2.4} d="M6-4.5h11a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V-3.5a1 1 0 0 1 1-1z" /></g></g>
        </mask>
        <mask id={`${id}-n2`} maskUnits="userSpaceOnUse" x="-12" y="-40" width="48" height="80">
          <path fill="#fff" stroke="none" d="M-12-40h48v80h-48z" />
          <g className="la-wallet__fx-in2"><g className="la-wallet__fx-in2-note2"><path fill="#000" stroke="#000" strokeWidth={2.4} d="M6-4.5h11a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V-3.5a1 1 0 0 1 1-1z" /></g></g>
        </mask>
      </defs>
      <g className="la-wallet__wallet">
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        <g fill="currentColor" stroke="none" clipPath={`url(#${id}-over)`}>
          <g mask={`url(#${id}-n2)`}>
            <g mask={`url(#${id}-n1)`}><g className="la-wallet__fx-in0"><g className="la-wallet__fx-in0-note0"><path className="la-wallet__fx-in0-note0-art" mask={`url(#${id}-coin)`} d="M6-4.5h11a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V-3.5a1 1 0 0 1 1-1z" /></g></g></g>
            <g className="la-wallet__fx-in1"><g className="la-wallet__fx-in1-note1"><path className="la-wallet__fx-in1-note1-art" mask={`url(#${id}-coin)`} d="M6-4.5h11a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V-3.5a1 1 0 0 1 1-1z" /></g></g>
          </g>
          <g className="la-wallet__fx-in2"><g className="la-wallet__fx-in2-note2"><path className="la-wallet__fx-in2-note2-art" mask={`url(#${id}-coin)`} d="M6-4.5h11a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V-3.5a1 1 0 0 1 1-1z" /></g></g>
        </g>
      </g>
    </svg>
  )
}

export default WalletIcon
